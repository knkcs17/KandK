import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  COMPANY_PRINCIPLES,
  LEGAL_DOCUMENTS,
  LEGAL_PAGE_LIST,
  type LegalPageId,
} from '../utils/siteContentData';
import {
  BRAND_CONTACT,
  SERVICE_DIVISIONS,
  type QuoteServiceOption,
} from '../utils/servicesData';

interface AboutPageViewProps {
  onBackHome: () => void;
  onRequestService: (service: QuoteServiceOption) => void;
  onOpenPortfolio: () => void;
}

export function AboutPageView({
  onBackHome,
  onRequestService,
  onOpenPortfolio,
}: AboutPageViewProps) {
  return (
    <section
      aria-labelledby="about-page-heading"
      className="bg-[var(--kk-bg)] py-16 sm:py-24 min-h-[75vh] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--kk-border)] pb-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[var(--kk-ink-muted)]">
            <button
              type="button"
              onClick={onBackHome}
              className="font-medium text-[var(--kk-accent-blue)] hover:underline cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true" className="mx-2 text-[var(--kk-ink-muted)]">
              /
            </span>
            <span className="font-semibold text-[var(--kk-ink)]">About Us</span>
          </nav>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] px-4 py-2 text-xs font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div
            style={{ backgroundImage: 'var(--kk-highlight-card-bg)' }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[var(--kk-border)] p-8 sm:p-10 text-[var(--kk-ink)] shadow-[var(--kk-card-shadow-lg)]"
          >
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-gold-text)] tracking-wide">
                Trusted since
              </p>
              <p className="mt-2 font-display text-6xl font-extrabold tabular-nums kk-catchy-gradient-text">
                {BRAND_CONTACT.establishedYear}
              </p>
              <p className="mt-5 text-base text-[var(--kk-ink-body)] leading-[1.75]">
                MSME-registered and reputed digital service provider supporting individuals, small businesses, creators, and growing teams.
              </p>
            </div>
            <div className="mt-10 pt-6 border-t border-[var(--kk-border)] flex items-center gap-3 text-sm text-[var(--kk-accent-blue)] font-semibold">
              <span>English</span>
              <span aria-hidden="true" className="text-[var(--kk-ink-muted)]">
                ·
              </span>
              <span>മലയാളം</span>
              <span aria-hidden="true" className="text-[var(--kk-ink-muted)]">
                ·
              </span>
              <span>हिन्दी</span>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-8 sm:p-10 shadow-[var(--kk-card-shadow)]">
            <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-blue)] tracking-wide">
              Who we are
            </p>
            <h1
              id="about-page-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
            >
              A dependable partner for everyday digital work
            </h1>
            <p className="mt-5 text-base leading-[1.75] text-[var(--kk-ink-body)]">
              {BRAND_CONTACT.companyName} is a digital and business support provider operating since 2012 and registered under MSME. We help individuals and businesses save time by taking care of practical digital work with care and consistency.
            </p>
            <p className="mt-4 text-base leading-[1.75] text-[var(--kk-ink-body)]">
              From data entry and formatted documents to websites, trilingual translations, video editing, and social media support, our aim is simple: do the work carefully, communicate clearly, and let you focus on what matters most to you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onRequestService('Data & Business Support')}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--kk-cta-bg)] px-6 py-3 text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenPortfolio}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] px-6 py-3 text-sm font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
              >
                <span>View Portfolio</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Principles */}
        <div className="mt-20">
          <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-teal)] tracking-wide">
            What we stand for
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[var(--kk-ink)]">
            The principles behind our work
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {COMPANY_PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 shadow-[var(--kk-card-shadow)]"
              >
                <span className="font-mono text-xs font-semibold text-[var(--kk-accent-blue)] tabular-nums">
                  {principle.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--kk-ink)]">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm text-[var(--kk-ink-body)] leading-[1.7]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Core Areas */}
        <div className="mt-20">
          <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-gold-text)] tracking-wide">
            What we do
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[var(--kk-ink)]">
            Four areas, one team
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {SERVICE_DIVISIONS.map((div) => (
              <div
                key={div.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 sm:p-8 shadow-[var(--kk-card-shadow)]"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[var(--kk-accent-teal)] tabular-nums">
                    {div.index}. {div.shortLabel}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--kk-ink)]">
                    {div.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[var(--kk-ink-body)] leading-[1.75]">
                    {div.summary}
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onRequestService(div.quoteOption)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--kk-accent-blue)] hover:opacity-80 cursor-pointer"
                  >
                    <span>Request this service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface LegalPageViewProps {
  legalPageId: LegalPageId;
  onSelectLegalPage: (pageId: LegalPageId) => void;
  onBackHome: () => void;
  onContactClick: () => void;
}

export function LegalPageView({
  legalPageId,
  onSelectLegalPage,
  onBackHome,
  onContactClick,
}: LegalPageViewProps) {
  const doc = LEGAL_DOCUMENTS[legalPageId];

  return (
    <section
      aria-labelledby="legal-page-heading"
      className="bg-[var(--kk-bg)] py-16 sm:py-24 min-h-[75vh] transition-colors duration-300"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--kk-border)] pb-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[var(--kk-ink-muted)]">
            <button
              type="button"
              onClick={onBackHome}
              className="font-medium text-[var(--kk-accent-blue)] hover:underline cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true" className="mx-2 text-[var(--kk-ink-muted)]">
              /
            </span>
            <span className="font-semibold text-[var(--kk-ink)]">{doc.title}</span>
          </nav>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] px-4 py-2 text-xs font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Legal document switcher tabs */}
        <div
          role="tablist"
          aria-label="Legal documents"
          className="mb-10 inline-flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-tab)] p-1.5"
        >
          {LEGAL_PAGE_LIST.map((item) => {
            const active = item.id === legalPageId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectLegalPage(item.id)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--kk-cta-bg)] text-[var(--kk-cta-ink)] font-semibold shadow-sm'
                    : 'text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] hover:bg-[var(--kk-surface-hover)]'
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Document Card */}
        <article className="rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-8 sm:p-12 shadow-[var(--kk-card-shadow)]">
          <div className="border-b border-[var(--kk-border-soft)] pb-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--kk-accent-teal)]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{BRAND_CONTACT.companyName} · Legal Notice</span>
            </div>
            <h1
              id="legal-page-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
            >
              {doc.title}
            </h1>
            <p className="mt-2.5 text-xs sm:text-sm text-[var(--kk-ink-muted)]">
              Last updated:{' '}
              <span className="font-medium text-[var(--kk-ink)]">{doc.lastUpdated}</span>
            </p>
            <p className="mt-5 text-sm sm:text-base leading-[1.75] text-[var(--kk-ink-body)]">
              {doc.intro}
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {doc.sections.map((section, idx) => (
              <div key={section.heading}>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--kk-ink)]">
                  <span className="font-mono text-sm text-[var(--kk-accent-blue)] mr-2 tabular-nums">
                    0{idx + 1}.
                  </span>
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-4 text-sm sm:text-[15px] leading-[1.75] text-[var(--kk-ink-body)]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-3 list-disc pl-5 space-y-2 text-[var(--kk-ink-strong)]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--kk-border-soft)] pt-7">
            <p className="text-xs sm:text-sm text-[var(--kk-ink-muted)]">
              Have a question about this policy? Reach our team directly.
            </p>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--kk-cta-bg)] px-6 py-3 text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
