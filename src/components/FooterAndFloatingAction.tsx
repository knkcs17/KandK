import { useState } from 'react';
import { FileText, Mail, MessageCircle, Phone, X } from 'lucide-react';
import {
  BRAND_CONTACT,
  SERVICE_DIVISIONS,
  type QuoteServiceOption,
} from '../utils/servicesData';
import {
  LEGAL_PAGE_LIST,
  type AppPageId,
  type LegalPageId,
} from '../utils/siteContentData';
import { buildWhatsAppUrl } from '../utils/quoteValidation';

interface FooterAndFloatingActionProps {
  onNavigatePage: (page: AppPageId, sectionId?: string) => void;
  onSelectLegalPage: (page: LegalPageId) => void;
  onSelectServiceForQuote: (service: QuoteServiceOption) => void;
  onJumpToQuote: () => void;
}

export default function FooterAndFloatingAction({
  onNavigatePage,
  onSelectLegalPage,
  onSelectServiceForQuote,
  onJumpToQuote,
}: FooterAndFloatingActionProps) {
  const [quickOpen, setQuickOpen] = useState(false);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hello K and K Consultancy and Services, I would like a quick quote for my requirement.',
  );

  return (
    <>
      <footer className="border-t border-[var(--kk-border)] bg-[var(--kk-bg-footer)] pt-14 pb-10 text-[var(--kk-ink)] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--kk-border)]">
            {/* Brand column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_CONTACT.logoPath}
                  alt="K and K Consultancy and Services logo"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-xl object-cover border border-[var(--kk-border)] shadow-sm shrink-0"
                />
                <div>
                  <p className="font-display text-base sm:text-lg font-bold text-[var(--kk-ink)]">
                    {BRAND_CONTACT.companyName}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--kk-accent-gold-text)] font-semibold">
                    {BRAND_CONTACT.tagline}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--kk-ink-body)] max-w-md">
                MSME-registered digital services partner supporting businesses, creators, and teams since 2012 across Data, Web, Languages, and Media.
              </p>
              <div className="mt-4 flex flex-col gap-2 text-sm text-[var(--kk-ink-body)]">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href={`tel:+${BRAND_CONTACT.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[var(--kk-ink)] hover:text-[var(--kk-accent-blue)] transition-colors tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--kk-accent-blue)]" aria-hidden="true" />
                    <span>{BRAND_CONTACT.phoneDisplay}</span>
                  </a>
                  <span aria-hidden="true" className="text-[var(--kk-ink-muted)]">
                    ·
                  </span>
                  <span className="text-xs text-[var(--kk-ink-muted)]">{BRAND_CONTACT.hours}</span>
                </div>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--kk-ink)] hover:text-[var(--kk-accent-blue)] transition-colors break-all w-fit"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--kk-accent-teal)] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
              </div>
            </div>

            {/* Company / Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold text-[var(--kk-ink)]">Company</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--kk-ink-body)]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'home')}
                    className="hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('about')}
                    className="hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('portfolio')}
                    className="hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                  >
                    Portfolio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('insights')}
                    className="hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                  >
                    Latest Insights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('drive')}
                    className="hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                  >
                    Client Google Drive
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'process')}
                    className="hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                  >
                    How We Work
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'faq')}
                    className="hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'contact')}
                    className="hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                  >
                    Contact &amp; Quote
                  </button>
                </li>
              </ul>
            </div>

            {/* Service Links */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold text-[var(--kk-ink)]">
                Core Service Divisions
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--kk-ink-body)]">
                {SERVICE_DIVISIONS.map((division) => (
                  <li key={division.id}>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(division.quoteOption)}
                      className="text-left hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                    >
                      {division.index}. {division.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Legal Navigation & Copyright */}
          <div className="mt-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[var(--kk-ink-muted)]">
            <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {LEGAL_PAGE_LIST.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onSelectLegalPage(doc.id)}
                  className="font-medium text-[var(--kk-ink-body)] hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                >
                  {doc.title}
                </button>
              ))}
            </nav>

            <p>© 2026 K and K Consultancy and Services. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp / Quick-Quote Action Button */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
        {quickOpen && (
          <div
            role="region"
            aria-label="Quick contact options"
            className="w-72 rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-4 shadow-2xl text-[var(--kk-ink)]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--kk-border-soft)]">
              <div>
                <p className="font-display text-sm font-bold text-[var(--kk-ink)]">
                  Need a Quick Quote?
                </p>
                <p className="text-xs text-[var(--kk-ink-muted)]">{BRAND_CONTACT.hours}</p>
              </div>
              <button
                type="button"
                aria-label="Close quick quote menu"
                onClick={() => setQuickOpen(false)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--kk-ink-muted)] hover:text-[var(--kk-ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex flex-col gap-2">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg bg-[var(--kk-surface-muted)] border border-[var(--kk-border)] px-3.5 py-2.5 text-xs font-medium text-[var(--kk-ink)] hover:border-[var(--kk-accent-teal)] transition-colors"
              >
                <MessageCircle
                  className="h-4 w-4 text-[var(--kk-accent-teal)] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-semibold">WhatsApp Directly</span>
                  <span className="block font-mono text-[11px] text-[var(--kk-ink-muted)] tabular-nums">
                    {BRAND_CONTACT.phoneDisplay}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => {
                  setQuickOpen(false);
                  onJumpToQuote();
                }}
                className="flex items-center gap-2.5 rounded-lg bg-[var(--kk-cta-bg)] px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open Free Quote Form</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          aria-expanded={quickOpen}
          aria-label="Open WhatsApp and Quick Quote menu"
          onClick={() => setQuickOpen((prev) => !prev)}
          className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-full border border-[#FDE68A]/70 bg-[#F59E0B] px-3.5 sm:px-4 text-xs sm:text-sm font-bold text-[#07162E] shadow-lg hover:bg-[#FBBF24] transition-colors whitespace-nowrap cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp / Quick Quote</span>
          <span className="sm:hidden">Quick Quote</span>
        </button>
      </div>
    </>
  );
}
