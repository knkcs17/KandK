import { useState } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import {
  LANGUAGE_PREVIEW_SAMPLES,
  getLanguageSample,
  type QuoteServiceOption,
  type ServiceDivision,
  type SupportedLanguageCode,
} from '../utils/servicesData';

interface TiltServiceCardProps {
  division: ServiceDivision;
  isHighlighted: boolean;
  onRequestService: (serviceOption: QuoteServiceOption) => void;
  onInspectDetails: (division: ServiceDivision) => void;
}

const DIVISION_ACCENT_VAR: Record<ServiceDivision['id'], string> = {
  data: 'var(--kk-accent-teal)',
  web: 'var(--kk-accent-blue)',
  languages: 'var(--kk-accent-purple)',
  media: 'var(--kk-accent-gold)',
};

export default function TiltServiceCard({
  division,
  isHighlighted,
  onRequestService,
  onInspectDetails,
}: TiltServiceCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, active: false });
  const [selectedLang, setSelectedLang] = useState<SupportedLanguageCode>('en');

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;
    setTilt({ rotateX, rotateY, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, active: false });
  };

  const activeLanguageSample = getLanguageSample(selectedLang);
  const accent = DIVISION_ACCENT_VAR[division.id];

  return (
    <article
      id={`service-card-${division.id}`}
      data-highlighted={isHighlighted ? 'true' : 'false'}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateY(-3px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: tilt.active
          ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`group relative flex h-full flex-col justify-between rounded-2xl border p-7 sm:p-9 will-change-transform bg-[var(--kk-surface)] shadow-[var(--kk-card-shadow)] ${
        isHighlighted
          ? 'border-[var(--kk-accent-blue)] ring-2 ring-[var(--kk-accent-blue)]/25'
          : 'border-[var(--kk-border)] hover:border-[var(--kk-accent-blue)]/55'
      }`}
    >
      <div>
        {/* Editorial header row */}
        <div className="flex items-baseline justify-between gap-4 border-b border-[var(--kk-border-soft)] pb-5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-sm font-semibold tabular-nums" style={{ color: accent }}>
              {division.index}.
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--kk-ink)]">
              {division.title}
            </h3>
          </div>
          <span className="text-xs font-semibold text-[var(--kk-ink-muted)] whitespace-nowrap shrink-0">
            {division.shortLabel}
          </span>
        </div>

        <p className="mt-5 text-sm sm:text-[15px] leading-[1.75] text-[var(--kk-ink-body)]">
          {division.summary}
        </p>

        {/* Deliverables checklist */}
        <ul className="mt-6 space-y-3.5 text-sm text-[var(--kk-ink-strong)]">
          {division.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>

        {/* Interactive trilingual preview for Language Services */}
        {division.id === 'languages' && (
          <div
            data-testid="language-preview-widget"
            className="mt-7 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--kk-border)]">
              <span className="text-xs font-semibold text-[var(--kk-ink-body)]">Live Trilingual Preview</span>
              <div
                role="tablist"
                aria-label="Preview greeting language"
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--kk-surface-tab)] border border-[var(--kk-border-soft)] p-1"
              >
                {LANGUAGE_PREVIEW_SAMPLES.map((sample) => {
                  const isActive = selectedLang === sample.code;
                  return (
                    <button
                      key={sample.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedLang(sample.code)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[var(--kk-cta-bg)] text-[var(--kk-cta-ink)] font-semibold shadow-sm'
                          : 'text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)]'
                      }`}
                    >
                      {sample.nativeLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 min-h-[84px]">
              <p className="text-sm sm:text-[15px] font-semibold leading-[1.7] text-[var(--kk-ink)]">
                “{activeLanguageSample.greeting}”
              </p>
              <p className="mt-2 text-xs text-[var(--kk-ink-muted)]">
                {activeLanguageSample.label} · {activeLanguageSample.caption}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer metadata & actions */}
      <div className="mt-8 pt-6 border-t border-[var(--kk-border-soft)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-xs sm:text-sm text-[var(--kk-ink-muted)]">
          <span>Typical turnaround: </span>
          <span className="text-[var(--kk-ink)] font-semibold">{division.turnaround}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onInspectDetails(division)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] px-4 py-2.5 text-xs font-semibold text-[var(--kk-ink-strong)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Info className="h-3.5 w-3.5 text-[var(--kk-accent-teal)]" aria-hidden="true" />
            <span>Scope</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestService(division.quoteOption)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--kk-cta-bg)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Request This Service</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
