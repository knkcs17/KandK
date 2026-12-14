import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateQuoteForm,
  createSubmittedQuoteRecord,
  buildWhatsAppUrl,
  buildQuoteMailtoUrl,
  buildQuoteEmailPayload,
  resolveQuoteFormEndpoint,
  submitQuoteRequest,
} from './quoteValidation';
import { BRAND_CONTACT } from './servicesData';

test('validateQuoteForm rejects empty required fields without silent fallback', () => {
  const result = validateQuoteForm({
    name: '   ',
    email: '',
    phone: '',
    service: 'Data & Business Support',
    details: 'short',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.details);
  assert.equal(result.errors.phone, undefined);
});

test('validateQuoteForm catches invalid email and malformed optional phone', () => {
  const result = validateQuoteForm({
    name: 'Ananya Nair',
    email: 'ananya-at-example',
    phone: '123',
    service: 'Language Services',
    details: 'Need English to Malayalam translation for a 20-page handbook.',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.equal(result.errors.name, undefined);
  assert.equal(result.errors.details, undefined);
});

test('validateQuoteForm accepts valid quote submission with optional phone omitted or formatted', () => {
  const validWithPhone = validateQuoteForm({
    name: 'Rahul Menon',
    email: 'rahul@enterprise.in',
    phone: '+91 98765 43210',
    service: 'Website & Content',
    details: 'Looking to redesign our corporate WordPress website with 6 pages.',
  });
  assert.equal(validWithPhone.isValid, true);
  assert.deepEqual(validWithPhone.errors, {});

  const validWithoutPhone = validateQuoteForm({
    name: 'Meera Iyer',
    email: 'meera@studio.co',
    phone: '',
    service: 'Video/Audio & Social Media',
    details: 'Weekly YouTube editing with English and Hindi subtitles.',
  });
  assert.equal(validWithoutPhone.isValid, true);
});

test('createSubmittedQuoteRecord creates reference ID, WhatsApp link, and mailto link', () => {
  const fixedDate = new Date(2026, 3, 15, 11, 30, 0);
  const record = createSubmittedQuoteRecord(
    {
      name: '  Arjun Verma ',
      email: 'arjun@company.com',
      phone: '+91 7017688185',
      service: 'Data & Business Support',
      details: 'Monthly Excel dashboard cleanup and PDF report formatting.',
    },
    fixedDate,
  );

  assert.match(record.referenceId, /^KK-20260415-\d{4}$/);
  assert.equal(record.values.name, 'Arjun Verma');
  assert.ok(record.whatsappUrl.startsWith('https://wa.me/917017688185?text='));
  assert.ok(decodeURIComponent(record.whatsappUrl).includes(record.referenceId));
  assert.ok(record.mailtoUrl.startsWith(`mailto:${BRAND_CONTACT.email}?subject=`));
  assert.ok(decodeURIComponent(record.mailtoUrl).includes(record.referenceId));
  assert.ok(buildWhatsAppUrl('Hello').includes('917017688185'));
});

test('buildQuoteEmailPayload and resolveQuoteFormEndpoint target kandkdigitalservices@gmail.com cleanly', () => {
  assert.equal(
    resolveQuoteFormEndpoint(undefined),
    'https://formsubmit.co/ajax/kandkdigitalservices@gmail.com',
  );
  assert.equal(
    resolveQuoteFormEndpoint('https://formspree.io/f/example'),
    'https://formspree.io/f/example',
  );
  assert.equal(
    resolveQuoteFormEndpoint('invalid-url'),
    'https://formsubmit.co/ajax/kandkdigitalservices@gmail.com',
  );

  const payload = buildQuoteEmailPayload(
    {
      name: 'Divya Krishnan',
      email: 'divya@example.com',
      phone: '',
      service: 'Language Services',
      details: 'Translate our 10-page brochure into Malayalam and Hindi.',
    },
    'KK-20261214-4201',
  );

  assert.equal(payload._replyto, 'divya@example.com');
  assert.equal(payload._subject, 'New Quote Request [KK-20261214-4201] — Language Services');
  assert.equal(payload._template, 'table');
  assert.equal(payload._captcha, 'false');
  assert.equal(payload.phone, 'Not provided');
  assert.ok(
    buildQuoteMailtoUrl(
      {
        name: 'Divya Krishnan',
        email: 'divya@example.com',
        phone: '',
        service: 'Language Services',
        details: 'Translate our 10-page brochure into Malayalam and Hindi.',
      },
      'KK-20261214-4201',
    ).includes('kandkdigitalservices@gmail.com'),
  );
});

test('submitQuoteRequest handles JSON success, explicit rejection, and network failure cleanly', async () => {
  const sampleValues = {
    name: 'Kiran Rao',
    email: 'kiran@example.com',
    phone: '+91 9876543210',
    service: 'Website & Content' as const,
    details: 'Need a responsive WordPress build for our consulting practice.',
  };

  let capturedUrl = '';
  let capturedHeaders: Record<string, string> = {};
  const okResult = await submitQuoteRequest(sampleValues, 'KK-20261214-5001', {
    fetchFn: (async (input, init) => {
      capturedUrl = String(input);
      capturedHeaders = (init?.headers ?? {}) as Record<string, string>;
      return new Response(
        JSON.stringify({ success: 'true', message: 'The email was sent successfully.' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }) as typeof fetch,
  });

  assert.equal(okResult.ok, true);
  assert.equal(capturedUrl, 'https://formsubmit.co/ajax/kandkdigitalservices@gmail.com');
  assert.equal(capturedHeaders.Accept, 'application/json');

  const rejectedResult = await submitQuoteRequest(sampleValues, 'KK-20261214-5002', {
    fetchFn: (async () =>
      new Response(JSON.stringify({ success: 'false', message: 'Activation required.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })) as typeof fetch,
  });
  assert.equal(rejectedResult.ok, false);
  assert.match(rejectedResult.message, /Activation required/);

  const networkErrorResult = await submitQuoteRequest(sampleValues, 'KK-20261214-5003', {
    fetchFn: (async () => {
      throw new Error('offline');
    }) as typeof fetch,
  });
  assert.equal(networkErrorResult.ok, false);
});
