import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  HardDrive,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BRAND_CONTACT,
  FAQ_ITEMS,
  QUOTE_SERVICE_OPTIONS,
  type QuoteServiceOption,
} from '../utils/servicesData';
import type { DriveFileItem } from '../utils/googleDriveApi';
import {
  buildQuoteMailtoUrl,
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
  createSubmittedQuoteRecord,
  generateQuoteReferenceId,
  submitQuoteRequest,
  validateQuoteForm,
  type QuoteFormValues,
  type QuoteValidationErrors,
  type SubmittedQuoteRecord,
} from '../utils/quoteValidation';

interface FaqAndContactSectionProps {
  preselectedService: QuoteServiceOption;
  serviceSelectionSignal: number;
  attachedDriveFiles?: DriveFileItem[];
  onRemoveDriveFile?: (fileId: string) => void;
  onClearDriveFiles?: () => void;
  onOpenDrivePortal?: () => void;
}

export default function FaqAndContactSection({
  preselectedService,
  serviceSelectionSignal,
  attachedDriveFiles = [],
  onRemoveDriveFile,
  onClearDriveFiles,
  onOpenDrivePortal,
}: FaqAndContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const [formValues, setFormValues] = useState<QuoteFormValues>({
    name: '',
    email: '',
    phone: '',
    service: preselectedService,
    details: '',
  });
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitFailure, setSubmitFailure] = useState<{
    message: string;
    referenceId: string;
    mailtoUrl: string;
    whatsappUrl: string;
  } | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedQuoteRecord | null>(null);

  useEffect(() => {
    setFormValues((prev) => ({ ...prev, service: preselectedService }));
    setSubmittedRecord(null);
    setSubmitFailure(null);
  }, [preselectedService, serviceSelectionSignal]);

  const handleFieldChange = <K extends keyof QuoteValidationErrors>(
    field: K,
    value: QuoteFormValues[K],
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (submitFailure) {
      setSubmitFailure(null);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validation = validateQuoteForm(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitFailure(null);
      return;
    }

    setErrors({});
    setSubmitFailure(null);
    setIsSubmitting(true);

    const now = new Date();
    const referenceId = generateQuoteReferenceId(now);
    const configuredEndpoint = import.meta.env.VITE_QUOTE_FORM_ENDPOINT as string | undefined;
    const attachedRefs = attachedDriveFiles.map((file) => ({
      id: file.id,
      name: file.name,
      webViewLink: file.webViewLink,
    }));
    const submissionValues: QuoteFormValues = {
      ...formValues,
      attachedFiles: attachedRefs.length > 0 ? attachedRefs : undefined,
    };

    const result = await submitQuoteRequest(submissionValues, referenceId, {
      endpoint: configuredEndpoint,
      honeypot,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      const cleanedMessage = buildQuoteWhatsAppMessage(submissionValues, referenceId);
      setSubmitFailure({
        message: result.message,
        referenceId,
        mailtoUrl: buildQuoteMailtoUrl(submissionValues, referenceId),
        whatsappUrl: buildWhatsAppUrl(cleanedMessage),
      });
      return;
    }

    const record = createSubmittedQuoteRecord(
      submissionValues,
      now,
      'email',
      result.message,
      referenceId,
    );
    setSubmittedRecord(record);
  };

  const handleResetForm = () => {
    setSubmittedRecord(null);
    setSubmitFailure(null);
    setErrors({});
    setHoneypot('');
    onClearDriveFiles?.();
    setFormValues({
      name: '',
      email: '',
      phone: '',
      service: preselectedService,
      details: '',
    });
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello K and K Consultancy and Services, I would like to discuss a project and request a free quote.',
  );

  return (
    <>
      {/* Section: Interactive FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-[var(--kk-border)] bg-[var(--kk-bg-alt)] py-24 sm:py-32 transition-colors duration-300"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <div className="text-left sm:text-center">
            <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-gold-text)] tracking-wide">
              Common Questions · Straightforward Answers
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base sm:text-[17px] text-[var(--kk-ink-body)] max-w-2xl sm:mx-auto leading-[1.75]">
              Quick answers on our four divisions, trilingual translation work, WordPress maintenance, turnaround times, and MSME registration.
            </p>
          </div>

          <div className="mt-12 sm:mt-14 divide-y divide-[var(--kk-border)] rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-6 px-6 sm:px-8 py-6 sm:py-7 text-left hover:bg-[var(--kk-surface-hover)] transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="block text-xs font-semibold text-[var(--kk-accent-teal)]">
                          {item.topic}
                        </span>
                        <span className="mt-1.5 block font-display text-base sm:text-lg font-bold text-[var(--kk-ink)]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--kk-accent-blue)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      className="px-6 sm:px-8 pb-7 pt-0 text-sm sm:text-[15px] leading-[1.75] text-[var(--kk-ink-body)]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section: Contact & Free Quote */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-[var(--kk-border)] bg-[var(--kk-bg-band)] py-24 sm:py-32 transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left column: Direct contact info */}
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-blue)] tracking-wide">
                Free Project Quote · Same-Day Response
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
              >
                Tell Us What You Need Done
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-[var(--kk-ink-body)] leading-[1.75]">
                Share your requirement, files, or target deadline. We will reply with a clear quote and realistic delivery timeline — no jargon, no obligation.
              </p>

              <div className="mt-10 space-y-6 rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 sm:p-9 shadow-[var(--kk-card-shadow)]">
                <div className="flex items-start gap-4 pb-6 border-b border-[var(--kk-border-soft)]">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--kk-accent-blue)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[var(--kk-ink-muted)]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={`tel:+${BRAND_CONTACT.phoneRaw}`}
                      className="mt-1 block font-mono text-base font-semibold text-[var(--kk-ink)] hover:text-[var(--kk-accent-blue)] transition-colors tabular-nums"
                    >
                      {BRAND_CONTACT.phoneDisplay}
                    </a>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--kk-accent-teal)] hover:opacity-80 transition-opacity"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Message directly on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-[var(--kk-border-soft)]">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--kk-accent-blue)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--kk-ink-muted)]">Direct Email</p>
                    <a
                      href={`mailto:${BRAND_CONTACT.email}`}
                      className="mt-1 block text-sm sm:text-[15px] font-semibold text-[var(--kk-ink)] hover:text-[var(--kk-accent-blue)] transition-colors break-all"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-[var(--kk-border-soft)]">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--kk-accent-teal)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[var(--kk-ink-muted)]">Working Hours</p>
                    <p className="mt-1 text-sm font-semibold text-[var(--kk-ink)]">
                      {BRAND_CONTACT.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--kk-accent-gold)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[var(--kk-ink-muted)]">
                      Business Registration
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--kk-ink)]">
                      {BRAND_CONTACT.registrationStatus} · Serving Clients Since{' '}
                      {BRAND_CONTACT.establishedYear}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: Interactive Quote Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 sm:p-10 shadow-[var(--kk-card-shadow-lg)]">
                {submittedRecord ? (
                  <div data-testid="quote-confirmation" role="status" className="py-2">
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        className="h-7 w-7 shrink-0 text-[var(--kk-accent-blue)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono text-xs font-semibold text-[var(--kk-accent-teal)] tabular-nums">
                          Quote Reference: {submittedRecord.referenceId}
                        </p>
                        <h3 className="font-display text-2xl font-bold text-[var(--kk-ink)]">
                          Quote Request Sent
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-[var(--kk-ink-body)] leading-relaxed">
                      Thank you,{' '}
                      <span className="font-semibold text-[var(--kk-ink)]">
                        {submittedRecord.values.name}
                      </span>
                      . Your inquiry for{' '}
                      <span className="font-semibold text-[var(--kk-accent-blue)]">
                        {submittedRecord.values.service}
                      </span>{' '}
                      has been emailed to{' '}
                      <span className="font-medium text-[var(--kk-ink)]">
                        {BRAND_CONTACT.email}
                      </span>
                      . Our team will reply to{' '}
                      <span className="font-medium text-[var(--kk-ink)]">
                        {submittedRecord.values.email}
                      </span>{' '}
                      with a clear quote and timeline.
                    </p>

                    <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] p-4 text-sm">
                      <div>
                        <dt className="text-xs text-[var(--kk-ink-muted)]">Selected Service</dt>
                        <dd className="mt-0.5 font-semibold text-[var(--kk-ink)]">
                          {submittedRecord.values.service}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[var(--kk-ink-muted)]">Logged At</dt>
                        <dd className="mt-0.5 font-mono font-semibold text-[var(--kk-ink)] tabular-nums">
                          {submittedRecord.submittedAtLabel}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[var(--kk-ink-muted)]">Requirement Summary</dt>
                        <dd className="mt-0.5 text-[var(--kk-ink-body)]">
                          {submittedRecord.values.details}
                        </dd>
                      </div>
                      {submittedRecord.values.attachedFiles &&
                        submittedRecord.values.attachedFiles.length > 0 && (
                          <div className="sm:col-span-2">
                            <dt className="text-xs text-[var(--kk-ink-muted)]">
                              Attached Google Drive Files
                            </dt>
                            <dd className="mt-1 flex flex-wrap gap-2">
                              {submittedRecord.values.attachedFiles.map((file) => (
                                <span
                                  key={file.id}
                                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--kk-border)] bg-[var(--kk-surface)] px-2.5 py-1 text-xs font-medium text-[var(--kk-ink)]"
                                >
                                  <HardDrive
                                    className="h-3.5 w-3.5 text-[var(--kk-accent-blue)] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{file.name}</span>
                                </span>
                              ))}
                            </dd>
                          </div>
                        )}
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={submittedRecord.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#07162E] hover:bg-[#FBBF24] transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Also Send on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] px-4 py-2.5 text-sm font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Invisible anti-spam honeypot field */}
                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      className="hidden"
                    />

                    <div className="border-b border-[var(--kk-border-soft)] pb-5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--kk-ink)]">
                        Request a Free Quote
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[var(--kk-ink-muted)]">
                        Fields marked with * are required. Inquiries go directly to{' '}
                        <span className="font-medium text-[var(--kk-ink)]">
                          {BRAND_CONTACT.email}
                        </span>
                        .
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-sm font-semibold text-[var(--kk-ink)] mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="quote-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your name"
                          value={formValues.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'quote-name-error' : undefined}
                          className={`w-full rounded-lg border bg-[var(--kk-surface-muted)] px-4 py-3 text-sm text-[var(--kk-ink)] placeholder-[var(--kk-ink-muted)] focus:bg-[var(--kk-surface)] focus:outline-none ${
                            errors.name
                              ? 'border-[var(--kk-danger)] focus:border-[var(--kk-danger)]'
                              : 'border-[var(--kk-border-input)] focus:border-[var(--kk-accent-blue)]'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="quote-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[var(--kk-danger)]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-sm font-semibold text-[var(--kk-ink)] mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="quote-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={formValues.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'quote-email-error' : undefined}
                          className={`w-full rounded-lg border bg-[var(--kk-surface-muted)] px-4 py-3 text-sm text-[var(--kk-ink)] placeholder-[var(--kk-ink-muted)] focus:bg-[var(--kk-surface)] focus:outline-none ${
                            errors.email
                              ? 'border-[var(--kk-danger)] focus:border-[var(--kk-danger)]'
                              : 'border-[var(--kk-border-input)] focus:border-[var(--kk-accent-blue)]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="quote-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[var(--kk-danger)]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-sm font-semibold text-[var(--kk-ink)] mb-2"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91 98765 43210"
                          value={formValues.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                          className={`w-full rounded-lg border bg-[var(--kk-surface-muted)] px-4 py-3 text-sm text-[var(--kk-ink)] placeholder-[var(--kk-ink-muted)] focus:bg-[var(--kk-surface)] focus:outline-none ${
                            errors.phone
                              ? 'border-[var(--kk-danger)] focus:border-[var(--kk-danger)]'
                              : 'border-[var(--kk-border-input)] focus:border-[var(--kk-accent-blue)]'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="quote-phone-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[var(--kk-danger)]"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-service"
                          className="block text-sm font-semibold text-[var(--kk-ink)] mb-2"
                        >
                          Service Required
                        </label>
                        <select
                          id="quote-service"
                          name="service"
                          value={formValues.service}
                          onChange={(e) =>
                            handleFieldChange('service', e.target.value as QuoteServiceOption)
                          }
                          className="w-full rounded-lg border border-[var(--kk-border-input)] bg-[var(--kk-surface-muted)] px-4 py-3 text-sm text-[var(--kk-ink)] focus:bg-[var(--kk-surface)] focus:border-[var(--kk-accent-blue)] focus:outline-none"
                        >
                          {QUOTE_SERVICE_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="bg-[var(--kk-surface)] text-[var(--kk-ink)]"
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-details"
                        className="block text-sm font-semibold text-[var(--kk-ink)] mb-2"
                      >
                        Project Details *
                      </label>
                      <textarea
                        id="quote-details"
                        name="details"
                        rows={4}
                        required
                        placeholder="Describe your task, approximate volume or page/video count, preferred language(s), and target deadline..."
                        value={formValues.details}
                        onChange={(e) => handleFieldChange('details', e.target.value)}
                        aria-invalid={Boolean(errors.details)}
                        aria-describedby={errors.details ? 'quote-details-error' : undefined}
                        className={`w-full rounded-lg border bg-[var(--kk-surface-muted)] px-4 py-3 text-sm leading-relaxed text-[var(--kk-ink)] placeholder-[var(--kk-ink-muted)] focus:bg-[var(--kk-surface)] focus:outline-none ${
                          errors.details
                            ? 'border-[var(--kk-danger)] focus:border-[var(--kk-danger)]'
                            : 'border-[var(--kk-border-input)] focus:border-[var(--kk-accent-blue)]'
                        }`}
                      />
                      {errors.details && (
                        <p
                          id="quote-details-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--kk-danger)]"
                        >
                          {errors.details}
                        </p>
                      )}
                    </div>

                    {onOpenDrivePortal && (
                      <div className="rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] p-5">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-[var(--kk-ink)]">
                              Google Drive Project Files (Optional)
                            </p>
                            <p className="mt-1 text-xs text-[var(--kk-ink-muted)]">
                              Attach documents, spreadsheets, or media directly from your Google Drive.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={onOpenDrivePortal}
                            className="inline-flex items-center gap-2 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <HardDrive
                              className="h-3.5 w-3.5 text-[var(--kk-accent-blue)] shrink-0"
                              aria-hidden="true"
                            />
                            <span>
                              {attachedDriveFiles.length > 0
                                ? `Manage Drive Files (${attachedDriveFiles.length})`
                                : 'Attach from Google Drive'}
                            </span>
                          </button>
                        </div>

                        {attachedDriveFiles.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2.5 pt-3.5 border-t border-[var(--kk-border-soft)]">
                            {attachedDriveFiles.map((file) => (
                              <span
                                key={file.id}
                                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--kk-border)] bg-[var(--kk-surface)] px-3 py-1.5 text-xs font-medium text-[var(--kk-ink)] max-w-full"
                              >
                                <HardDrive
                                  className="h-3.5 w-3.5 text-[var(--kk-accent-blue)] shrink-0"
                                  aria-hidden="true"
                                />
                                <span className="truncate max-w-[200px]">{file.name}</span>
                                {onRemoveDriveFile && (
                                  <button
                                    type="button"
                                    aria-label={`Remove ${file.name}`}
                                    onClick={() => onRemoveDriveFile(file.id)}
                                    className="ml-0.5 rounded text-[var(--kk-ink-muted)] hover:text-[var(--kk-danger)] cursor-pointer"
                                  >
                                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                )}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {submitFailure && (
                      <div
                        role="alert"
                        data-testid="quote-submit-fallback"
                        className="rounded-xl border border-[var(--kk-danger)]/40 bg-[var(--kk-surface-muted)] p-4 text-sm"
                      >
                        <div className="flex items-start gap-2.5">
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--kk-danger)]"
                            aria-hidden="true"
                          />
                          <div className="space-y-2.5">
                            <p className="font-semibold text-[var(--kk-ink)]">
                              Automatic email delivery paused ({submitFailure.referenceId})
                            </p>
                            <p className="text-xs sm:text-sm text-[var(--kk-ink-body)] leading-relaxed">
                              {submitFailure.message}
                            </p>
                            <div className="flex flex-wrap items-center gap-2.5 pt-1">
                              <a
                                href={submitFailure.mailtoUrl}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--kk-cta-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Send via Email App</span>
                              </a>
                              <a
                                href={submitFailure.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F59E0B] px-3.5 py-2 text-xs font-bold text-[#07162E] hover:bg-[#FBBF24] transition-colors"
                              >
                                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Send on WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-[var(--kk-ink-muted)]">
                        Confidential handling · Direct team reply during business hours
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--kk-cta-bg)] px-6 py-3 text-sm font-semibold text-[var(--kk-cta-ink)] shadow-sm hover:bg-[var(--kk-cta-hover)] disabled:opacity-70 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Sending Request...</span>
                          </>
                        ) : submitFailure ? (
                          <span>Try Sending Again</span>
                        ) : (
                          <span>Request Free Quote</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
