import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroScene3D from './components/HeroScene3D';
import SceneErrorBoundary from './components/SceneErrorBoundary';
import ServicesSection from './components/ServicesSection';
import PortfolioShowcase from './components/PortfolioShowcase';
import WhyUsAndProcess from './components/WhyUsAndProcess';
import InsightsSection from './components/InsightsSection';
import FaqAndContactSection from './components/FaqAndContactSection';
import FooterAndFloatingAction from './components/FooterAndFloatingAction';
import ClientDrivePortal from './components/ClientDrivePortal';
import { AboutPageView, LegalPageView } from './components/AboutAndLegalPages';
import type { DriveFileItem } from './utils/googleDriveApi';
import {
  HERO_STATS,
  type QuoteServiceOption,
  type ServiceDivisionId,
} from './utils/servicesData';
import {
  isLegalPageId,
  parsePageFromHash,
  type AppPageId,
  type LegalPageId,
} from './utils/siteContentData';
import {
  DEFAULT_THEME_MODE,
  THEME_STORAGE_KEY,
  parseThemeMode,
  toggleThemeMode,
  type ThemeMode,
} from './utils/themeMode';

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return DEFAULT_THEME_MODE;
    try {
      return parseThemeMode(window.localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return DEFAULT_THEME_MODE;
    }
  });
  const [activePage, setActivePage] = useState<AppPageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'home',
  );
  const [highlightedDivision, setHighlightedDivision] = useState<ServiceDivisionId | null>(null);
  const [selectedServiceFilter, setSelectedServiceFilter] = useState<'all' | ServiceDivisionId>(
    'all',
  );
  const [preselectedQuoteService, setPreselectedQuoteService] = useState<QuoteServiceOption>(
    'Data & Business Support',
  );
  const [serviceSelectionSignal, setServiceSelectionSignal] = useState(0);
  const [attachedDriveFiles, setAttachedDriveFiles] = useState<DriveFileItem[]>([]);

  const heroRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);

  // Apply active theme to <html> and persist user choice
  useEffect(() => {
    if (themeMode === 'midnight') {
      document.documentElement.setAttribute('data-theme', 'midnight');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [themeMode]);

  const handleToggleTheme = () => {
    setThemeMode((prev) => toggleThemeMode(prev));
  };

  // Sync browser back/forward hash navigation cleanly
  useEffect(() => {
    const onHashChange = () => {
      const next = parsePageFromHash(window.location.hash);
      setActivePage(next);
      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Track hero scroll progress smoothly without causing React re-renders on scroll
  useEffect(() => {
    const updateScrollProgress = () => {
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const height = Math.max(heroEl.offsetHeight, 1);
      const progress = Math.max(0, Math.min(1, window.scrollY / height));
      scrollProgressRef.current = progress;
    };

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, [activePage]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigatePage = (page: AppPageId, sectionId?: string) => {
    setActivePage(page);
    if (page === 'home') {
      const nextHash = sectionId ? `#${sectionId}` : '#home';
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
      window.setTimeout(() => {
        if (sectionId && sectionId !== 'home') {
          scrollToElement(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      const nextHash = `#page/${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectLegalPage = (legalId: LegalPageId) => {
    handleNavigatePage(legalId);
  };

  const handleSelectHeroDivision = (divisionId: ServiceDivisionId) => {
    setHighlightedDivision(divisionId);
    setSelectedServiceFilter('all');
    window.setTimeout(() => {
      const targetCard = document.getElementById(`service-card-${divisionId}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        scrollToElement('services');
      }
    }, 40);
  };

  const handleRequestService = (serviceOption: QuoteServiceOption) => {
    setPreselectedQuoteService(serviceOption);
    setServiceSelectionSignal((prev) => prev + 1);
    handleNavigatePage('home', 'contact');
    window.setTimeout(() => {
      const nameInput = document.getElementById('quote-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 350);
  };

  const handleJumpToQuote = () => {
    handleNavigatePage('home', 'contact');
  };

  const handleExploreServices = () => {
    scrollToElement('services');
  };

  const handleAttachDriveFiles = (files: DriveFileItem[]) => {
    setAttachedDriveFiles(files);
    handleNavigatePage('home', 'contact');
  };

  const handleRemoveDriveFile = (fileId: string) => {
    setAttachedDriveFiles((prev) => prev.filter((item) => item.id !== fileId));
  };

  const handleClearDriveFiles = () => {
    setAttachedDriveFiles([]);
  };

  return (
    <div className="min-h-screen bg-[var(--kk-bg)] text-[var(--kk-ink)] overflow-x-clip transition-colors duration-200">
      <Navbar
        activePage={activePage}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        onNavigatePage={handleNavigatePage}
        onQuoteClick={handleJumpToQuote}
      />

      <main>
        {activePage === 'about' && (
          <AboutPageView
            onBackHome={() => handleNavigatePage('home', 'home')}
            onRequestService={handleRequestService}
            onOpenPortfolio={() => handleNavigatePage('portfolio')}
          />
        )}

        {activePage === 'portfolio' && (
          <PortfolioShowcase
            mode="page"
            onAskSimilarProject={handleRequestService}
            onBackHome={() => handleNavigatePage('home', 'home')}
          />
        )}

        {activePage === 'insights' && (
          <InsightsSection
            mode="page"
            onRequestRelatedService={handleRequestService}
            onBackHome={() => handleNavigatePage('home', 'home')}
          />
        )}

        {activePage === 'drive' && (
          <ClientDrivePortal
            attachedFiles={attachedDriveFiles}
            onAttachFilesToQuote={handleAttachDriveFiles}
            onBackHome={() => handleNavigatePage('home', 'home')}
          />
        )}

        {isLegalPageId(activePage) && (
          <LegalPageView
            legalPageId={activePage}
            onSelectLegalPage={handleSelectLegalPage}
            onBackHome={() => handleNavigatePage('home', 'home')}
            onContactClick={handleJumpToQuote}
          />
        )}

        {activePage === 'home' && (
          <>
            {/* Hero Section with adaptive Sunlit Pearl / Original Midnight Navy 3D Floating Hub */}
            <section
              id="home"
              ref={heroRef}
              aria-labelledby="hero-heading"
              style={{ backgroundImage: 'var(--kk-hero-bg)' }}
              className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                  {/* Left Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-6"
                  >
                    <p className="text-xs sm:text-sm font-semibold text-[var(--kk-accent-gold)] tracking-wide">
                      MSME Registered{' '}
                      <span aria-hidden="true" className="mx-2 text-[var(--kk-accent-teal)]">
                        •
                      </span>{' '}
                      Serving Clients Since 2012
                    </p>

                    <h1
                      id="hero-heading"
                      className="mt-5 font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-extrabold leading-[1.1] tracking-tight text-[var(--kk-ink)]"
                    >
                      Your Trusted{' '}
                      <span className="kk-catchy-gradient-text">Digital Partner</span>
                    </h1>

                    <p className="mt-6 text-base sm:text-lg leading-[1.75] text-[var(--kk-ink-body)] max-w-xl">
                      Data, documents, websites, translations, video and social media — handled by one reliable team so you can focus on growing your business.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={handleJumpToQuote}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--kk-cta-bg)] px-7 py-3.5 text-sm sm:text-base font-semibold text-[var(--kk-cta-ink)] shadow-sm hover:bg-[var(--kk-cta-hover)] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        <span>Get a Free Quote</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={handleExploreServices}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--kk-border-input)] bg-[var(--kk-surface)] px-7 py-3.5 text-sm sm:text-base font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        <span>Explore Services</span>
                        <ArrowDownRight className="h-4 w-4 text-[var(--kk-accent-teal)]" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-9 text-xs sm:text-sm leading-relaxed text-[var(--kk-ink-muted)]">
                      Data &amp; Business Support · Website &amp; Content · English, Malayalam &amp; Hindi · Video &amp; Social Media
                    </p>
                  </motion.div>

                  {/* Right Column: Interactive 3D Floating Hub */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-6"
                  >
                    <SceneErrorBoundary onSelectDivision={handleSelectHeroDivision}>
                      <HeroScene3D
                        activeDivision={highlightedDivision}
                        onSelectDivision={handleSelectHeroDivision}
                        scrollProgressRef={scrollProgressRef}
                        themeMode={themeMode}
                      />
                    </SceneErrorBoundary>
                  </motion.div>
                </div>

                {/* Live Stats Bar */}
                <div
                  aria-label="Key company facts"
                  className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--kk-border)] rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] shadow-[var(--kk-card-shadow)]"
                >
                  {HERO_STATS.map((stat, idx) => (
                    <div key={stat.label} className="px-6 py-5 sm:px-8 sm:py-7">
                      <p
                        className={`font-display text-base sm:text-lg font-extrabold tabular-nums ${
                          idx % 2 === 0 ? 'text-[var(--kk-accent-blue)]' : 'text-[var(--kk-ink)]'
                        }`}
                      >
                        {stat.label}
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[var(--kk-ink-muted)]">{stat.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Services Section */}
            <ServicesSection
              highlightedDivision={highlightedDivision}
              selectedFilter={selectedServiceFilter}
              onFilterChange={(filter) => {
                setSelectedServiceFilter(filter);
                if (filter !== 'all') {
                  setHighlightedDivision(filter);
                }
              }}
              onRequestService={handleRequestService}
            />

            {/* Portfolio Showcase Preview (with full 9-category Portfolio page link) */}
            <PortfolioShowcase
              mode="preview"
              onAskSimilarProject={handleRequestService}
              onOpenFullPortfolio={() => handleNavigatePage('portfolio')}
            />

            {/* Why Choose K and K + Interactive 4-Step Process */}
            <WhyUsAndProcess
              onStartProjectClick={handleJumpToQuote}
              onOpenAboutPage={() => handleNavigatePage('about')}
            />

            {/* Latest Insights — Tips, Guides and Updates */}
            <InsightsSection
              mode="preview"
              onRequestRelatedService={handleRequestService}
              onOpenAllInsights={() => handleNavigatePage('insights')}
            />

            {/* FAQ Accordion + Contact & Free Quote Form */}
            <FaqAndContactSection
              preselectedService={preselectedQuoteService}
              serviceSelectionSignal={serviceSelectionSignal}
              attachedDriveFiles={attachedDriveFiles}
              onRemoveDriveFile={handleRemoveDriveFile}
              onClearDriveFiles={handleClearDriveFiles}
              onOpenDrivePortal={() => handleNavigatePage('drive')}
            />
          </>
        )}
      </main>

      <FooterAndFloatingAction
        onNavigatePage={handleNavigatePage}
        onSelectLegalPage={handleSelectLegalPage}
        onSelectServiceForQuote={handleRequestService}
        onJumpToQuote={handleJumpToQuote}
      />
    </div>
  );
}
