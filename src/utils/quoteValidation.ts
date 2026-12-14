import { BRAND_CONTACT, QUOTE_SERVICE_OPTIONS, type QuoteServiceOption } from './servicesData';

export interface AttachedDriveFileRef {
  id: string;
  name: string;
  webViewLink?: string;
}

export interface QuoteFormValues {
  name: string;
  email: string;
  phone: string;
  service: QuoteServiceOption;
  details: string;
  attachedFiles?: AttachedDriveFileRef[];
}

export interface QuoteValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  details?: string;
}

export interface QuoteValidationResult {
  isValid: boolean;
  errors: QuoteValidationErrors;
}

export interface SubmittedQuoteRecord {
  referenceId: string;
  submittedAtLabel: string;
  values: QuoteFormValues;
  whatsappUrl: string;
  mailtoUrl: string;
  deliveryMethod: 'email' | 'manual-fallback';
  deliveryMessage?: string;
}

export interface QuoteEmailPayload {
  name: string;
  email: string;
  phone: string;
  service: QuoteServiceOption;
  details: string;
  attached_drive_files?: string;
  quote_reference: string;
  _subject: string;
  _replyto: string;
  _template: 'table';
  _captcha: 'false';
  _honey: string;
}

export interface QuoteSubmitResult {
  ok: boolean;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s()-]{7,20}$/;

export function validateQuoteForm(values: QuoteFormValues): QuoteValidationResult {
  const errors: QuoteValidationErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const trimmedPhone = values.phone.trim();
  if (trimmedPhone.length > 0) {
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (!PHONE_ALLOWED_PATTERN.test(trimmedPhone) || digitsOnly.length < 8 || digitsOnly.length > 15) {
      errors.phone = 'Enter a valid phone or WhatsApp number (8–15 digits).';
    }
  }

  if (!QUOTE_SERVICE_OPTIONS.includes(values.service)) {
    errors.service = 'Please select a service category.';
  }

  const trimmedDetails = values.details.trim();
  if (!trimmedDetails) {
    errors.details = 'Please describe your project requirement or deadline.';
  } else if (trimmedDetails.length < 12) {
    errors.details = 'Please share at least a brief sentence (12+ characters) about your requirement.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONTACT.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function formatAttachedDriveFiles(files?: AttachedDriveFileRef[]): string {
  if (!files || files.length === 0) return '';
  return files
    .map((f) => (f.webViewLink ? `${f.name} (${f.webViewLink})` : f.name))
    .join(' | ');
}

export function buildQuoteWhatsAppMessage(values: QuoteFormValues, referenceId?: string): string {
  const attachedSummary = formatAttachedDriveFiles(values.attachedFiles);
  const lines = [
    `Hello K and K Consultancy and Services,`,
    referenceId ? `Quote Reference: ${referenceId}` : null,
    `Name: ${values.name.trim()}`,
    `Service: ${values.service}`,
    `Email: ${values.email.trim()}`,
    values.phone.trim() ? `Phone/WhatsApp: ${values.phone.trim()}` : null,
    attachedSummary ? `Google Drive Files: ${attachedSummary}` : null,
    `Project Details: ${values.details.trim()}`,
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildQuoteMailtoUrl(values: QuoteFormValues, referenceId: string): string {
  const subject = `Quote Request [${referenceId}] — ${values.service}`;
  const body = buildQuoteWhatsAppMessage(values, referenceId);
  return `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function generateQuoteReferenceId(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const suffix = String((now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) % 9000 + 1000);
  return `KK-${year}${month}${day}-${suffix}`;
}

export function resolveQuoteFormEndpoint(configuredEndpoint?: string): string {
  const trimmed = configuredEndpoint?.trim();
  if (trimmed && /^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return BRAND_CONTACT.formSubmitAjaxUrl;
}

export function buildQuoteEmailPayload(
  values: QuoteFormValues,
  referenceId: string,
  honeypot = '',
): QuoteEmailPayload {
  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();
  const attachedSummary = formatAttachedDriveFiles(values.attachedFiles);

  return {
    name: values.name.trim(),
    email: trimmedEmail,
    phone: trimmedPhone || 'Not provided',
    service: values.service,
    details: values.details.trim(),
    ...(attachedSummary ? { attached_drive_files: attachedSummary } : {}),
    quote_reference: referenceId,
    _subject: `New Quote Request [${referenceId}] — ${values.service}`,
    _replyto: trimmedEmail,
    _template: 'table',
    _captcha: 'false',
    _honey: honeypot,
  };
}

export async function submitQuoteRequest(
  values: QuoteFormValues,
  referenceId: string,
  options?: {
    endpoint?: string;
    honeypot?: string;
    fetchFn?: typeof fetch;
    timeoutMs?: number;
  },
): Promise<QuoteSubmitResult> {
  const endpoint = resolveQuoteFormEndpoint(options?.endpoint);
  const fetchFn = options?.fetchFn ?? globalThis.fetch;
  const payload = buildQuoteEmailPayload(values, referenceId, options?.honeypot ?? '');

  if (typeof fetchFn !== 'function') {
    return {
      ok: false,
      message: 'Unable to send automatically from this browser. Please send via Email App or WhatsApp below.',
    };
  }

  const controller = new AbortController();
  const timeoutMs = options?.timeoutMs ?? 12000;
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let body: { success?: boolean | string; message?: string } | null = null;
    try {
      body = (await response.json()) as { success?: boolean | string; message?: string };
    } catch {
      body = null;
    }

    const explicitlyFailed = body?.success === false || body?.success === 'false';
    if (!response.ok || explicitlyFailed) {
      return {
        ok: false,
        message:
          body?.message ||
          'We could not deliver the email automatically right now. You can retry or send directly via Email App or WhatsApp.',
      };
    }

    return {
      ok: true,
      message: body?.message || 'Quote request delivered to our team inbox.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Network connection interrupted while sending. Please try again or use WhatsApp / Email App below.',
    };
  } finally {
    clearTimeout(timer);
  }
}

export function createSubmittedQuoteRecord(
  values: QuoteFormValues,
  now = new Date(),
  deliveryMethod: 'email' | 'manual-fallback' = 'email',
  deliveryMessage?: string,
  explicitReferenceId?: string,
): SubmittedQuoteRecord {
  const cleanedValues: QuoteFormValues = {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    service: values.service,
    details: values.details.trim(),
    attachedFiles: values.attachedFiles,
  };

  const referenceId = explicitReferenceId ?? generateQuoteReferenceId(now);
  const whatsappMessage = buildQuoteWhatsAppMessage(cleanedValues, referenceId);

  return {
    referenceId,
    submittedAtLabel: now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }),
    values: cleanedValues,
    whatsappUrl: buildWhatsAppUrl(whatsappMessage),
    mailtoUrl: buildQuoteMailtoUrl(cleanedValues, referenceId),
    deliveryMethod,
    deliveryMessage,
  };
}
