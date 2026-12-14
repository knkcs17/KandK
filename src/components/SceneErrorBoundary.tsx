import { Component, type ReactNode } from 'react';
import { BRAND_CONTACT, SERVICE_DIVISIONS, type ServiceDivisionId } from '../utils/servicesData';

interface SceneErrorBoundaryProps {
  children: ReactNode;
  onSelectDivision: (divisionId: ServiceDivisionId) => void;
}

interface SceneErrorBoundaryState {
  hasError: boolean;
}

export default class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="relative flex w-full h-[380px] sm:h-[440px] lg:h-[540px] flex-col items-center justify-between rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-6 text-center shadow-[var(--kk-card-shadow)]">
        <div className="flex w-full items-center justify-end text-xs text-[var(--kk-ink-muted)]">
          <span>4 Core Divisions</span>
        </div>

        <div className="flex flex-col items-center">
          <img
            src={BRAND_CONTACT.logoPath}
            alt="K and K Consultancy and Services logo"
            referrerPolicy="no-referrer"
            className="h-36 w-36 rounded-2xl object-contain border border-[var(--kk-border)] shadow-sm"
          />
          <p className="mt-4 text-sm text-[var(--kk-ink-body)] max-w-xs">
            Choose a division below to explore deliverables and request a free quote.
          </p>
        </div>

        <div className="grid w-full grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] p-1.5">
          {SERVICE_DIVISIONS.map((division) => (
            <button
              key={division.id}
              type="button"
              onClick={() => this.props.onSelectDivision(division.id)}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-[var(--kk-surface)] border border-[var(--kk-border)] px-2.5 py-2 text-xs font-semibold text-[var(--kk-ink)] hover:bg-[var(--kk-cta-bg)] hover:text-[var(--kk-cta-ink)] transition-colors cursor-pointer"
            >
              <span className="font-mono text-[11px] text-[var(--kk-accent-blue)]">{division.index}</span>
              <span>{division.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }
}
