import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  filterPortfolioByGroup,
  type PortfolioCategoryGroup,
} from '../utils/siteContentData';
import type { QuoteServiceOption } from '../utils/servicesData';

interface PortfolioShowcaseProps {
  mode: 'preview' | 'page';
  onAskSimilarProject: (service: QuoteServiceOption) => void;
  onOpenFullPortfolio?: () => void;
  onBackHome?: () => void;
}

const PORTFOLIO_FILTERS: Array<{ id: PortfolioCategoryGroup; label: string }> = [
  { id: 'all', label: 'All Work (9)' },
  { id: 'media', label: 'Video & Social' },
  { id: 'web', label: 'Web & Content' },
  { id: 'data', label: 'Data & Admin' },
  { id: 'languages', label: 'Languages' },
];

const GROUP_ACCENT: Record<Exclude<PortfolioCategoryGroup, 'all'>, string> = {
  media: 'var(--kk-accent-gold)',
  web: 'var(--kk-accent-blue)',
  data: 'var(--kk-accent-teal)',
  languages: 'var(--kk-accent-purple)',
};

export default function PortfolioShowcase({
  mode,
  onAskSimilarProject,
  onOpenFullPortfolio,
  onBackHome,
}: PortfolioShowcaseProps) {
  const [selectedGroup, setSelectedGroup] = useState<PortfolioCategoryGroup>('all');

  const filtered = filterPortfolioByGroup(PORTFOLIO_ITEMS, selectedGroup);
  const itemsToRender = mode === 'preview' && selectedGroup === 'all' ? filtered.slice(0, 6) : filtered;

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className={
        mode === 'page'
          ? 'bg-[var(--kk-bg)] py-12 sm:py-16 min-h-[75vh]'
          : 'border-t border-[var(--kk-border)] bg-[var(--kk-bg-alt)] py-20 sm:py-24'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {mode === 'page' && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--kk-border)] pb-5">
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
              <span className="font-semibold text-[var(--kk-ink)]">Portfolio</span>
            </nav>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </button>
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[var(--kk-accent-blue)] tracking-wide">
              Portfolio · Work We Deliver Across Every Service
            </p>
            <h2
              id="portfolio-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
            >
              {mode === 'page'
                ? 'A Look at the Work We Deliver'
                : 'Proven Delivery Across 9 Service Tracks'}
            </h2>
            <p className="mt-3 text-base text-[var(--kk-ink-body)] leading-relaxed">
              From active YouTube channels and WordPress builds to cleaned spreadsheets, articles, podcasts, and English–Malayalam–Hindi translations.
            </p>
          </div>

          {/* Interactive Portfolio Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio work"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-tab)] p-1"
          >
            {PORTFOLIO_FILTERS.map((tab) => {
              const active = selectedGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(tab.id)}
                  className={`rounded-lg px-3 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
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

        <motion.div
          key={`${mode}-${selectedGroup}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {itemsToRender.map((item) => {
            const accent = GROUP_ACCENT[item.group];
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-6 shadow-[var(--kk-card-shadow)] hover:border-[var(--kk-accent-blue)]/55 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--kk-border-soft)] pb-3.5 text-xs">
                    <span className="font-mono font-semibold tabular-nums" style={{ color: accent }}>
                      {item.index}
                    </span>
                    <span className="font-medium text-[var(--kk-ink-muted)]">{item.groupLabel}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--kk-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--kk-ink-body)] leading-relaxed">
                    {item.tagline}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--kk-ink-strong)]">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: accent }}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--kk-border-soft)] flex flex-col gap-3">
                  <p className="text-xs text-[var(--kk-ink-muted)]">
                    <span className="font-semibold text-[var(--kk-ink)]">Outcome: </span>
                    {item.sampleOutcome}
                  </p>
                  <button
                    type="button"
                    onClick={() => onAskSimilarProject(item.quoteOption)}
                    className="inline-flex items-center justify-between rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-soft)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--kk-accent-blue)] hover:bg-[var(--kk-cta-bg)] hover:text-[var(--kk-cta-ink)] hover:border-[var(--kk-cta-bg)] transition-colors cursor-pointer"
                  >
                    <span>Ask for a similar project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </motion.div>

        {mode === 'preview' && onOpenFullPortfolio && (
          <div
            style={{ backgroundImage: 'var(--kk-highlight-card-bg)' }}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[var(--kk-border)] p-6 sm:p-7 text-[var(--kk-ink)] shadow-[var(--kk-card-shadow)]"
          >
            <div>
              <p className="font-display text-lg sm:text-xl font-bold text-[var(--kk-ink)]">
                Explore All 9 Portfolio Specializations
              </p>
              <p className="mt-1 text-sm text-[var(--kk-ink-body)]">
                Including Audio &amp; Podcast Editing, Video &amp; Short-Form Editing, and Subtitles &amp; Captions.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenFullPortfolio}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--kk-cta-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Full Portfolio Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
