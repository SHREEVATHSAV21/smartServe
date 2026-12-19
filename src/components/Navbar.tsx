import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Insights', href: '#insights' },
  { label: 'About Us', href: '#about' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FFF9EF]/95 backdrop-blur-md border-b border-[#E4DDD0]'
          : 'bg-[#FFF9EF] border-b border-[#E4DDD0]/60'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark & single wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[18px] font-bold tracking-tight text-[#12372A] rounded-md"
        >
          <BrandMark />
          <span>SmartServe</span>
        </a>

        {/* Zone 2: Desktop nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#202820]/80 hover:text-[#12372A] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#2E8B57]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#simulator"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#12372A] px-5 py-2 text-sm font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-colors whitespace-nowrap shrink-0"
          >
            Get Started
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-lg border border-[#E4DDD0] bg-white text-[#12372A] hover:bg-[#F5ECDC] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E4DDD0] bg-[#FFF9EF] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#202820] hover:bg-[#F5ECDC] hover:text-[#12372A] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#simulator"
              onClick={handleNavClick}
              className="flex w-full items-center justify-center rounded-full bg-[#12372A] px-5 py-3 text-sm font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-colors"
            >
              Get Started
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
