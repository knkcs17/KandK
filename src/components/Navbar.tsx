import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND_CONTACT } from '../utils/servicesData';
import type { AppPageId } from '../utils/siteContentData';
import { getThemeMeta, type ThemeMode } from '../utils/themeMode';

interface NavbarProps {
  activePage: AppPageId;
  themeMode: ThemeMode;
  onToggleTheme: () => void;
  onNavigatePage: (page: AppPageId, sectionId?: string) => void;
  onQuoteClick: () => void;
}

interface NavItem {
  label: string;
  page: AppPageId;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', page: 'home', sectionId: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Services', page: 'home', sectionId: 'services' },
  { label: 'Portfolio', page: 'portfolio' },
  { label: 'Insights', page: 'insights' },
  { label: 'Drive', page: 'drive' },
  { label: 'Contact', page: 'home', sectionId: 'contact' },
];

export default function Navbar({
  activePage,
  themeMode,
  onToggleTheme,
  onNavigatePage,
  onQuoteClick,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const themeMeta = getThemeMeta(themeMode);
  const isMidnight = themeMode === 'midnight';

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    onNavigatePage(item.page, item.sectionId);
  };

  const handleMobileQuoteClick = () => {
    setMobileMenuOpen(false);
    onQuoteClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--kk-border)] bg-[var(--kk-header-bg)] transition-colors duration-200">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 lg:gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Brand lockup */}
        <button
          type="button"
          onClick={() => handleNavClick({ label: 'Home', page: 'home', sectionId: 'home' })}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group text-left cursor-pointer"
        >
          <img
            src={BRAND_CONTACT.logoPath}
            alt="K and K Consultancy and Services logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-lg object-cover border border-[var(--kk-border)] shrink-0 shadow-sm"
          />
          <span className="font-display text-sm sm:text-base font-bold tracking-normal text-[var(--kk-ink)] group-hover:text-[var(--kk-accent-blue)] transition-colors whitespace-nowrap">
            <span className="hidden sm:inline">{BRAND_CONTACT.companyName}</span>
            <span className="sm:hidden">K and K Consultancy</span>
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[var(--kk-ink-body)]"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent =
              (item.page !== 'home' && activePage === item.page) ||
              (item.label === 'Home' && activePage === 'home');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[var(--kk-accent-blue)] after:origin-left after:transition-transform after:duration-200 ${
                  isCurrent
                    ? 'text-[var(--kk-accent-blue)] font-semibold after:scale-x-100'
                    : 'hover:text-[var(--kk-ink)] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeMeta.switchToLabel}
            aria-pressed={isMidnight}
            title={themeMeta.switchToLabel}
            className="inline-flex h-9 sm:h-9 items-center justify-center gap-1.5 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] px-2.5 sm:px-3 text-xs font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isMidnight ? (
              <Sun className="h-3.5 w-3.5 text-[var(--kk-accent-gold)] shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[var(--kk-accent-blue)] shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{themeMeta.shortButtonLabel}</span>
          </button>

          <button
            type="button"
            onClick={onQuoteClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--kk-cta-bg)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--kk-cta-ink)] shadow-sm hover:bg-[var(--kk-cta-hover)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get a Free Quote
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center h-9 w-9 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[var(--kk-border)] bg-[var(--kk-surface)] px-4 pt-3 pb-5 shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[var(--kk-ink-body)] hover:bg-[var(--kk-surface-hover)] hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[var(--kk-border)] flex flex-col gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] px-4 py-2.5 text-sm font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] transition-colors cursor-pointer"
            >
              {isMidnight ? (
                <Sun className="h-4 w-4 text-[var(--kk-accent-gold)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--kk-accent-blue)]" aria-hidden="true" />
              )}
              <span>{themeMeta.switchToLabel}</span>
            </button>
            <button
              type="button"
              onClick={handleMobileQuoteClick}
              className="w-full rounded-lg bg-[var(--kk-cta-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors cursor-pointer"
            >
              Get a Free Quote
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
