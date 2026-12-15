import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  SERVICE_DIVISIONS,
  filterServicesByDivision,
  type QuoteServiceOption,
  type ServiceDivision,
  type ServiceDivisionId,
} from '../utils/servicesData';
import TiltServiceCard from './TiltServiceCard';

interface ServicesSectionProps {
  highlightedDivision: ServiceDivisionId | null;
  selectedFilter: 'all' | ServiceDivisionId;
  onFilterChange: (filter: 'all' | ServiceDivisionId) => void;
  onRequestService: (serviceOption: QuoteServiceOption) => void;
}

const FILTER_TABS: Array<{ id: 'all' | ServiceDivisionId; label: string }> = [
  { id: 'all', label: 'All Divisions' },
  { id: 'data', label: 'Data & Business' },
  { id: 'web', label: 'Website & Content' },
  { id: 'languages', label: 'Languages' },
  { id: 'media', label: 'Video & Social' },
];

export default function ServicesSection({
  highlightedDivision,
  selectedFilter,
  onFilterChange,
  onRequestService,
}: ServicesSectionProps) {
  const [modalDivision, setModalDivision] = useState<ServiceDivision | null>(null);

  const visibleServices = filterServicesByDivision(SERVICE_DIVISIONS, selectedFilter);

  useEffect(() => {
    if (!modalDivision) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalDivision(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalDivision]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-[var(--kk-border)] bg-[var(--kk-bg)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-teal)] tracking-wide">
              Four Integrated Divisions · One Dependable Team
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
            >
              Services Built Around Real Business Workloads
            </h2>
            <p className="mt-4 text-base sm:text-[17px] text-[var(--kk-ink-body)] leading-[1.75]">
              From daily spreadsheets and formatted reports to WordPress websites, trilingual translations, and YouTube production — choose one division or combine all four.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter services by division"
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-tab)] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(tab.id)}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-[var(--kk-cta-bg)] text-[var(--kk-cta-ink)] font-semibold shadow-sm'
                      : 'text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] hover:bg-[var(--kk-surface-hover)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-12 sm:mt-14 grid gap-8 lg:gap-10 items-stretch ${
            visibleServices.length === 1 ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {visibleServices.map((division) => (
            <TiltServiceCard
              key={division.id}
              division={division}
              isHighlighted={highlightedDivision === division.id}
              onRequestService={onRequestService}
              onInspectDetails={setModalDivision}
            />
          ))}
        </motion.div>
      </div>

      {/* Accessible Service Scope Modal */}
      {modalDivision && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030D1B]/75 px-4 py-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalDivision(null);
          }}
        >
          <div className="w-full max-w-xl rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 sm:p-10 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--kk-border-soft)] pb-5">
              <div>
                <p className="text-xs font-mono font-semibold text-[var(--kk-accent-teal)]">
                  Division {modalDivision.index} · {modalDivision.shortLabel}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-[var(--kk-ink)]"
                >
                  {modalDivision.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close service scope dialog"
                onClick={() => setModalDivision(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-[1.7] text-[var(--kk-ink-body)]">
              {modalDivision.summary}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] p-5 text-xs sm:text-sm">
              <div>
                <span className="text-[var(--kk-ink-muted)] block">Typical Turnaround</span>
                <span className="mt-1 block font-semibold text-[var(--kk-ink)]">
                  {modalDivision.turnaround}
                </span>
              </div>
              <div>
                <span className="text-[var(--kk-ink-muted)] block">Best Suited For</span>
                <span className="mt-1 block font-semibold text-[var(--kk-ink)]">
                  {modalDivision.idealFor}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold text-[var(--kk-ink-muted)] tracking-wide">
                Included Capabilities
              </h4>
              <ul className="mt-3.5 space-y-3 text-sm text-[var(--kk-ink-strong)]">
                {modalDivision.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--kk-accent-blue)]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--kk-border-soft)] pt-6">
              <button
                type="button"
                onClick={() => setModalDivision(null)}
                className="rounded-lg border border-[var(--kk-border)] px-4 py-2 text-sm font-medium text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const quoteOpt = modalDivision.quoteOption;
                  setModalDivision(null);
                  onRequestService(quoteOpt);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--kk-cta-bg)] px-5 py-2 text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors cursor-pointer"
              >
                <span>Request This Service</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
