import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, X } from 'lucide-react';
import {
  INSIGHT_POSTS,
  filterInsightsByCategory,
  type InsightPost,
} from '../utils/siteContentData';
import type { QuoteServiceOption } from '../utils/servicesData';

interface InsightsSectionProps {
  mode: 'preview' | 'page';
  onRequestRelatedService: (service: QuoteServiceOption) => void;
  onOpenAllInsights?: () => void;
  onBackHome?: () => void;
}

const INSIGHT_CATEGORIES: Array<'all' | InsightPost['category']> = [
  'all',
  'Data & Productivity',
  'Websites & WordPress',
  'Languages',
  'Video & Social',
];

export default function InsightsSection({
  mode,
  onRequestRelatedService,
  onOpenAllInsights,
  onBackHome,
}: InsightsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | InsightPost['category']>('all');
  const [activePost, setActivePost] = useState<InsightPost | null>(null);

  const visiblePosts = filterInsightsByCategory(INSIGHT_POSTS, selectedCategory);

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost]);

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className={
        mode === 'page'
          ? 'bg-[var(--kk-bg)] py-16 sm:py-24 min-h-[75vh] transition-colors duration-300'
          : 'border-t border-[var(--kk-border)] bg-[var(--kk-bg)] py-24 sm:py-32 transition-colors duration-300'
      }
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {mode === 'page' && (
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
              <span className="font-semibold text-[var(--kk-ink)]">Latest Insights</span>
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
        )}

        <div className={mode === 'page' ? 'flex flex-col gap-8' : 'flex flex-col lg:flex-row lg:items-end justify-between gap-8'}>
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-teal)] tracking-wide">
              Latest insights
            </p>
            <h2
              id="insights-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
            >
              Tips, guides and updates
            </h2>
            <p className="mt-4 text-base sm:text-[17px] text-[var(--kk-ink-body)] leading-[1.75]">
              Practical checklists and digital workflow guides written by our team to help you keep spreadsheets, websites, translations, and channels running cleanly.
            </p>
          </div>

          {mode === 'page' ? (
            <div
              role="tablist"
              aria-label="Filter insight articles"
              className="inline-flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-tab)] p-1.5"
            >
              {INSIGHT_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--kk-cta-bg)] text-[var(--kk-cta-ink)] font-semibold'
                        : 'text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] hover:bg-[var(--kk-surface-hover)]'
                    }`}
                  >
                    {cat === 'all' ? 'All Posts' : cat}
                  </button>
                );
              })}
            </div>
          ) : (
            onOpenAllInsights && (
              <button
                type="button"
                onClick={onOpenAllInsights}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] px-5 py-3 text-sm font-semibold text-[var(--kk-accent-blue)] hover:bg-[var(--kk-cta-bg)] hover:text-[var(--kk-cta-ink)] hover:border-transparent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Browse All Articles</span>
              </button>
            )
          )}
        </div>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 sm:p-9 shadow-[var(--kk-card-shadow)] hover:border-[var(--kk-accent-blue)]/55 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--kk-ink-muted)]">
                  <span className="font-semibold text-[var(--kk-accent-teal)]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <time>{post.publishedDate}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--kk-ink)]">
                  {post.title}
                </h3>

                <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[var(--kk-ink-body)]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[var(--kk-border-soft)] flex items-center justify-between gap-4">
                <span className="text-xs text-[var(--kk-ink-muted)]">
                  Related:{' '}
                  <span className="font-medium text-[var(--kk-ink)]">{post.relatedService}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--kk-accent-blue)] hover:opacity-80 whitespace-nowrap cursor-pointer"
                >
                  <span>Read more</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Full Article Reader Dialog */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-article-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020A15]/80 px-4 py-6 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePost(null);
          }}
        >
          <article className="my-auto w-full max-w-2xl rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 sm:p-10 shadow-2xl max-h-[88vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--kk-border-soft)] pb-5">
              <div>
                <p className="text-xs text-[var(--kk-ink-muted)]">
                  <span className="font-semibold text-[var(--kk-accent-teal)]">
                    {activePost.category}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{activePost.publishedDate}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{activePost.readTime}</span>
                </p>
                <h3
                  id="insight-article-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[var(--kk-ink)]"
                >
                  {activePost.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close article reader"
                onClick={() => setActivePost(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm sm:text-base leading-[1.75] text-[var(--kk-ink-strong)]">
              {activePost.bodyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] p-6">
              <h4 className="font-display text-sm font-bold text-[var(--kk-ink)]">
                Key Takeaways
              </h4>
              <ul className="mt-3.5 space-y-3 text-sm text-[var(--kk-ink-body)]">
                {activePost.keyTakeaways.map((tip) => (
                  <li key={tip} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--kk-accent-blue)]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--kk-border-soft)] pt-6">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="rounded-lg border border-[var(--kk-border)] px-4 py-2 text-sm font-medium text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] cursor-pointer"
              >
                Close Article
              </button>
              <button
                type="button"
                onClick={() => {
                  const related = activePost.relatedService;
                  setActivePost(null);
                  onRequestRelatedService(related);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--kk-cta-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors cursor-pointer"
              >
                <span>Need {activePost.relatedService}? Get a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
