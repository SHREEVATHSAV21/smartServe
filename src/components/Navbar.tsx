import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { GITHUB_REPO_URL } from '../data/demoData';
import { resolveActiveSection } from '../utils/scroll';
import { GitHubIcon } from './BrandMark';
import Logo from './Logo.jsx';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'simulator', label: 'Dashboard', href: '#simulator' },
  { id: 'impact', label: 'Impact', href: '#impact' },
  { id: 'about', label: 'About Us', href: '#about' },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const visibilityRef = useRef<
    Record<string, { isIntersecting: boolean; ratio: number; top: number }>
  >({});

  // Track scrolled state for compact sticky height & backdrop blur.
  useEffect(() => {
    let rafId: number | null = null;

    const updateFromScroll = () => {
      rafId = null;
      const y = window.scrollY || 0;
      const isCompact = y > 24;
      setScrolled((prev) => (prev === isCompact ? prev : isCompact));

      // Refresh bounding tops so active pill stays exact on rapid manual scrolling.
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const prev = visibilityRef.current[id];
        visibilityRef.current[id] = {
          isIntersecting: prev?.isIntersecting ?? (rect.top < window.innerHeight && rect.bottom > 80),
          ratio: prev?.ratio ?? 0,
          top: rect.top,
        };
      }

      const next = resolveActiveSection(
        SECTION_IDS,
        y,
        Math.max(document.documentElement.scrollHeight, document.body.scrollHeight),
        window.innerHeight,
        visibilityRef.current
      );
      if (next) {
        setActiveId((prev) => (prev === next ? prev : next));
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    // IntersectionObserver scroll-spy across all primary sections.
    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                visibilityRef.current[entry.target.id] = {
                  isIntersecting: entry.isIntersecting,
                  ratio: entry.intersectionRatio,
                  top: entry.boundingClientRect.top,
                };
              }
              scheduleUpdate();
            },
            {
              rootMargin: '-12% 0px -35% 0px',
              threshold: [0, 0.15, 0.35, 0.6, 0.85],
            }
          )
        : null;

    if (observer) {
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }

    updateFromScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Lock background scrolling and support Escape key while mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        scrolled
          ? 'bg-[#FFFFFF]/92 backdrop-blur-md border-[#E4DDD0] shadow-[0_6px_24px_-16px_rgba(18,55,42,0.18)]'
          : 'bg-[#FFF9EF]/95 backdrop-blur-sm border-[#E4DDD0]/75'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8 transition-all duration-200 ${
          scrolled ? 'h-[60px]' : 'h-[72px]'
        }`}
      >
        {/* LEFT: S² Logo, brand name, and small subtitle */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg py-1"
        >
          <span className="hidden sm:inline-flex">
            <Logo />
          </span>
          <span className="inline-flex sm:hidden">
            <Logo size={36} showText={false} />
          </span>
        </a>

        {/* CENTER: Primary section links with rounded active indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-[#EAF5EE] text-[#12372A] font-semibold'
                    : 'text-[#202820]/80 hover:text-[#12372A] hover:bg-[#F5ECDC]/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: GitHub repository link + Get Started CTA + mobile hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View SmartServe source code on GitHub"
            title="View SmartServe on GitHub"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full border border-[#CEC4B2] bg-white px-3 xl:px-3.5 py-2.5 text-sm font-semibold text-[#12372A] hover:border-[#12372A] hover:bg-[#F5ECDC]/60 transition-colors whitespace-nowrap shrink-0"
          >
            <GitHubIcon className="h-4 w-4 shrink-0" />
            <span className="hidden xl:inline">GitHub</span>
          </a>

          <a
            href="#simulator"
            onClick={() => handleLinkClick('simulator')}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full bg-[#12372A] px-5 py-2.5 text-sm font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 group"
          >
            <span>Get Started</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden items-center justify-center h-11 w-11 rounded-xl border border-[#E4DDD0] bg-white text-[#12372A] hover:bg-[#F5ECDC] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated full-width mobile navigation panel */}
      <div
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        className={`lg:hidden overflow-hidden border-t border-[#E4DDD0] bg-[#FFF9EF] transition-all duration-250 ease-out ${
          mobileOpen
            ? 'max-h-[520px] opacity-100 pointer-events-auto'
            : 'max-h-0 opacity-0 pointer-events-none border-t-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-4 pt-3 pb-1 border-b border-[#E4DDD0]/60">
          <a
            href="#home"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleLinkClick('home')}
            className="inline-flex items-center gap-2 py-1"
          >
            <Logo size={36} showText={false} />
            <span className="text-sm font-bold tracking-tight text-[#12372A]">
              Menu
            </span>
          </a>
        </div>
        <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                tabIndex={mobileOpen ? 0 : -1}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleLinkClick(link.id)}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] min-h-[44px] transition-colors ${
                  isActive
                    ? 'bg-[#EAF5EE] text-[#12372A] font-semibold'
                    : 'font-medium text-[#202820] hover:bg-[#F5ECDC] hover:text-[#12372A]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="font-mono text-[10px] font-semibold text-[#2E8B57]">
                    ACTIVE
                  </span>
                )}
              </a>
            );
          })}

          <div className="pt-3 mt-2 border-t border-[#E4DDD0] space-y-2">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#CEC4B2] bg-white px-5 py-2.5 text-sm font-semibold text-[#12372A] hover:border-[#12372A] hover:bg-[#F5ECDC]/60 transition-colors"
            >
              <GitHubIcon className="h-4 w-4 shrink-0" />
              <span>View Source on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#simulator"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => handleLinkClick('simulator')}
              className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#12372A] px-5 py-3 text-sm font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-colors"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
