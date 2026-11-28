import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { doctorData } from '../data/doctorData';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);

  const isDark = theme === 'dark';

  useEffect(() => {
    const sectionIds = [
      { id: 'home', href: null },
      { id: 'about', href: '#about' },
      { id: 'specializations', href: '#specializations' },
      { id: 'conditions-treatments', href: '#conditions-treatments' },
      { id: 'achievements', href: '#about' },
      { id: 'consultation', href: '#consultation' },
    ] as const;

    const updateHeaderState = () => {
      const heroEl = document.getElementById('home');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setPastHero(rect.bottom <= 104);
      } else {
        setPastHero(window.scrollY > 420);
      }

      const probeY = 148;
      let currentHref: string | null = null;
      for (const item of sectionIds) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          currentHref = item.href;
        }
      }

      // If scrolled very near the bottom, highlight Consultation cleanly
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        currentHref = '#consultation';
      }

      setActiveHref(currentHref);
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHeaderState);
      window.removeEventListener('resize', updateHeaderState);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const lightTextOnHero = !pastHero;

  return (
    <header className="fixed top-4 inset-x-4 z-50 pointer-events-none">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-deep focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-deep"
      >
        Skip to main content
      </a>

      <div
        className={`pointer-events-auto mx-auto w-full max-w-[1180px] rounded-2xl transition-all duration-200 ${
          pastHero ? 'glass-nav-scrolled' : 'glass-nav-hero'
        }`}
      >
        <div className="flex h-[4.5rem] lg:h-[4.625rem] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Doctor Monogram & Wordmark */}
          <a
            href="#home"
            onClick={handleLinkClick}
            className="flex items-center gap-3 shrink-0 text-left no-underline group min-h-[44px]"
          >
            <span
              className={`w-10 h-10 rounded-xl border flex items-center justify-center font-serif text-sm font-semibold shrink-0 transition-colors ${
                lightTextOnHero
                  ? 'bg-on-deep/12 border-warm-light/45 text-warm-light'
                  : 'bg-accent border-accent text-accent-ink shadow-xs'
              }`}
              aria-hidden="true"
            >
              {doctorData.profile.monogram}
            </span>
            <span className="flex flex-col">
              <span
                className={`font-serif text-[1.0625rem] sm:text-[1.15rem] font-medium leading-tight tracking-tight transition-colors ${
                  lightTextOnHero
                    ? 'text-on-deep group-hover:text-warm-light'
                    : 'text-ink group-hover:text-accent'
                }`}
              >
                {doctorData.profile.shortName}
              </span>
              <span
                className={`text-[0.6875rem] font-medium tracking-[0.11em] uppercase mt-0.5 transition-colors ${
                  lightTextOnHero ? 'text-warm-light' : 'text-accent'
                }`}
              >
                {doctorData.profile.designation}
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1.5 xl:gap-2"
          >
            {doctorData.navigation.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3 py-2 rounded-xl text-[0.875rem] xl:text-[0.9375rem] transition-colors whitespace-nowrap ${
                    lightTextOnHero
                      ? isActive
                        ? 'font-semibold text-warm-light bg-on-deep/10'
                        : 'font-normal text-on-deep/90 hover:text-warm-light hover:bg-on-deep/6'
                      : isActive
                      ? 'font-semibold text-accent bg-alt'
                      : 'font-medium text-ink-muted hover:text-ink hover:bg-alt/60'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-3 right-3 bottom-1 h-[2px] rounded-full transition-transform duration-200 origin-center ${
                      lightTextOnHero ? 'bg-warm-light' : 'bg-accent'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Divider + Theme Toggle + Book Appointment / Mobile Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <span
              aria-hidden="true"
              className={`hidden lg:block h-6 w-px ${
                lightTextOnHero ? 'bg-on-deep/20' : 'bg-border-line'
              }`}
            />
            {/* On/Off Theme Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={onToggleTheme}
              className={`inline-flex items-center gap-2 min-h-[42px] px-2.5 rounded-xl border transition-colors cursor-pointer ${
                lightTextOnHero
                  ? 'border-on-deep/25 bg-on-deep/10 text-on-deep hover:border-warm-light/60'
                  : 'border-border-line bg-alt text-ink hover:border-warm'
              }`}
            >
              <span className="hidden xl:inline text-[0.75rem] font-medium tracking-[0.04em]">
                {isDark ? 'Dark' : 'Light'}
              </span>
              <span
                className={`relative inline-flex items-center w-11 h-6 rounded-full transition-colors p-0.5 ${
                  isDark
                    ? 'bg-accent'
                    : lightTextOnHero
                    ? 'bg-on-deep/25'
                    : 'bg-border-line'
                }`}
                aria-hidden="true"
              >
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded-full bg-surface text-ink shadow-sm transition-transform duration-200 ${
                    isDark ? 'translate-x-5' : 'translate-x-0'
                  }`}
                >
                  {isDark ? (
                    <Moon className="w-3 h-3 text-accent" />
                  ) : (
                    <Sun className="w-3 h-3 text-warm" />
                  )}
                </span>
              </span>
            </button>

            <a
              href="#consultation"
              className={`hidden lg:inline-flex ${
                lightTextOnHero ? 'btn-warm' : 'btn-primary'
              } text-[0.875rem] xl:text-[0.9375rem] px-4 xl:px-5 py-2 min-h-[2.625rem] whitespace-nowrap`}
            >
              <span>Book Appointment</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border transition-colors cursor-pointer ${
                lightTextOnHero
                  ? 'border-on-deep/30 bg-on-deep/15 text-on-deep hover:bg-on-deep/25'
                  : 'border-border-line bg-surface text-ink hover:bg-alt'
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Glass Slide-Down Menu */}
      <div
        id="mobile-navigation"
        className={`lg:hidden pointer-events-auto mx-auto w-full max-w-[1180px] mt-2 rounded-2xl overflow-hidden transition-[max-height,opacity] duration-200 ease-out ${
          mobileOpen
            ? 'max-h-[34rem] opacity-100 glass-nav-scrolled'
            : 'max-h-0 opacity-0 pointer-events-none border-0 shadow-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="p-4 flex flex-col gap-1">
          {doctorData.navigation.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={handleLinkClick}
                className={`min-h-[46px] flex items-center px-3.5 text-[1rem] rounded-xl transition-colors ${
                  isActive
                    ? 'font-semibold text-accent bg-alt border-l-2 border-accent'
                    : 'font-medium text-ink hover:text-accent hover:bg-alt'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-border-line">
            <a
              href="#consultation"
              onClick={handleLinkClick}
              className="btn-primary w-full justify-center"
            >
              Book Appointment
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
