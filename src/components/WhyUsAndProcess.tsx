import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, WORKFLOW_STEPS } from '../utils/servicesData';

interface WhyUsAndProcessProps {
  onStartProjectClick: () => void;
  onOpenAboutPage: () => void;
}

export default function WhyUsAndProcess({
  onStartProjectClick,
  onOpenAboutPage,
}: WhyUsAndProcessProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = WORKFLOW_STEPS[activeStepIndex];

  return (
    <>
      {/* Section: Why Choose K and K (6-Card Grid) */}
      <section
        id="why-us"
        aria-labelledby="why-us-heading"
        className="border-t border-[var(--kk-border)] bg-[var(--kk-bg)] py-24 sm:py-32 transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-gold-text)] tracking-wide">
                Why Businesses Stay With Us · Serving Clients Since 2012
              </p>
              <h2
                id="why-us-heading"
                className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
              >
                Why Choose K and K Consultancy
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-[var(--kk-ink-body)] leading-[1.75]">
                Practical execution, multilingual precision, and straightforward communication from an MSME-registered team you can count on every week.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenAboutPage}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] px-5 py-3 text-sm font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read Our Story &amp; Principles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
          >
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 sm:p-8 shadow-[var(--kk-card-shadow)] hover:border-[var(--kk-accent-blue)]/55 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between text-xs pb-4 border-b border-[var(--kk-border-soft)]">
                    <span className="font-mono font-semibold text-[var(--kk-accent-blue)] tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-[var(--kk-accent-gold-text)] font-semibold">
                      {item.metricLabel}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg sm:text-xl font-bold text-[var(--kk-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[var(--kk-ink-body)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section: How We Work (Interactive 4-Step Stepper) */}
      <section
        id="process"
        aria-labelledby="process-heading"
        style={{ backgroundImage: 'var(--kk-process-bg)' }}
        className="border-t border-[var(--kk-border)] py-24 sm:py-32 text-[var(--kk-ink)] transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-teal)] tracking-wide">
                Structured Delivery · Four Clear Stages
              </p>
              <h2
                id="process-heading"
                className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--kk-ink)]"
              >
                How We Work
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-[var(--kk-ink-body)] leading-[1.75]">
                Select any stage below to see how your requirement moves smoothly from first message to final approved delivery.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                aria-label="Previous workflow step"
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs font-semibold text-[var(--kk-ink-body)] tabular-nums px-2.5">
                Step {activeStep.stepNumber} / {WORKFLOW_STEPS.length}
              </span>
              <button
                type="button"
                aria-label="Next workflow step"
                disabled={activeStepIndex === WORKFLOW_STEPS.length - 1}
                onClick={() =>
                  setActiveStepIndex((prev) => Math.min(WORKFLOW_STEPS.length - 1, prev + 1))
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-12 sm:mt-14">
            <div className="hidden lg:block relative mb-6 h-1.5 w-full rounded-full bg-[var(--kk-border)] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[var(--kk-accent-blue)] via-[var(--kk-accent-teal)] to-[var(--kk-accent-gold)] transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${(activeStepIndex + 1) / WORKFLOW_STEPS.length})`,
                }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Workflow steps"
              className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-5"
            >
              {WORKFLOW_STEPS.map((step, index) => {
                const isActive = index === activeStepIndex;
                const isCompleted = index < activeStepIndex;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepIndex(index)}
                    className={`flex flex-col text-left rounded-xl border p-5 sm:p-6 transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'border-[var(--kk-accent-blue)] bg-[var(--kk-surface)] shadow-[var(--kk-card-shadow)]'
                        : isCompleted
                          ? 'border-[var(--kk-accent-teal)]/50 bg-[var(--kk-surface)] hover:border-[var(--kk-accent-blue)]/65'
                          : 'border-[var(--kk-border)] bg-[var(--kk-surface-muted)] hover:border-[var(--kk-accent-blue)]/50 hover:bg-[var(--kk-surface)]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full gap-2">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isActive
                            ? 'text-[var(--kk-accent-blue)]'
                            : isCompleted
                              ? 'text-[var(--kk-accent-teal)]'
                              : 'text-[var(--kk-ink-muted)]'
                        }`}
                      >
                        Step {step.code}
                      </span>
                      <span className="text-[11px] text-[var(--kk-ink-muted)] truncate">
                        {step.typicalTime}
                      </span>
                    </div>
                    <span className="mt-3 font-display text-base font-bold text-[var(--kk-ink)]">
                      {step.title}
                    </span>
                    <span className="mt-1.5 text-xs leading-relaxed text-[var(--kk-ink-body)]">
                      {step.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              data-testid="active-workflow-panel"
              className="mt-7 rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-7 sm:p-10 shadow-[var(--kk-card-shadow-lg)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2.5 text-xs text-[var(--kk-accent-blue)] font-mono font-semibold">
                    <span>Stage {activeStep.code} of 04</span>
                    <span aria-hidden="true" className="text-[var(--kk-ink-muted)]">
                      ·
                    </span>
                    <span className="text-[var(--kk-accent-gold-text)]">
                      {activeStep.typicalTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[var(--kk-ink)]">
                    {activeStep.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-[1.75] text-[var(--kk-ink-body)] max-w-2xl">
                    {activeStep.description}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between gap-5 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] p-6 sm:p-7">
                  <div>
                    <span className="text-xs font-medium text-[var(--kk-ink-muted)]">
                      What you receive at this stage
                    </span>
                    <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed font-bold text-[var(--kk-ink)]">
                      {activeStep.deliverable}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onStartProjectClick}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--kk-cta-bg)] px-5 py-3 text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Share Your Requirement</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
