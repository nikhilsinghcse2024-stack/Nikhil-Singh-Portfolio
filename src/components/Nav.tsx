import React, { useState, useEffect, useRef } from 'react';
import { SITE_CONTENT } from '../content';

export const Nav: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  // Track active section based on scroll position
  useEffect(() => {
    const sectionIds = SITE_CONTENT.navLinks.map((l) => l.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll and handle Escape key when mobile full-screen menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#3A3B3E] bg-[#111214]">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Left: Brand Wordmark */}
          <a
            href="#top"
            onClick={() => setActiveHref('')}
            className="font-display text-[16px] font-bold tracking-[-0.5px] uppercase text-[#F2EFE8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D]"
          >
            {SITE_CONTENT.brandName}
          </a>

          {/* Right: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {SITE_CONTENT.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`relative py-1.5 font-mono text-[11px] uppercase tracking-[1.5px] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#E5483D] after:transition-transform after:duration-200 after:origin-left motion-reduce:transition-none motion-reduce:after:transition-none ${
                    isActive
                      ? 'text-[#F2EFE8] after:scale-x-100'
                      : 'text-[#A8A29A] hover:text-[#F2EFE8] after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Square Menu Button */}
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-fullscreen-menu"
            aria-label="Open navigation menu"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-[#3A3B3E] rounded-none bg-transparent text-[#F2EFE8] transition-colors duration-200 hover:border-[#E5483D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D] cursor-pointer"
          >
            <svg
              viewBox="0 0 18 14"
              width="18"
              height="14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 2H17M1 7H17M1 12H17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Full-Screen Dark Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#111214] text-[#F2EFE8] md:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#3A3B3E] px-5">
            <a
              href="#top"
              onClick={() => handleLinkClick('')}
              className="font-display text-[16px] font-bold tracking-[-0.5px] uppercase text-[#F2EFE8]"
            >
              {SITE_CONTENT.brandName}
            </a>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#3A3B3E] rounded-none text-[#F2EFE8] transition-colors duration-200 hover:border-[#E5483D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D] cursor-pointer"
            >
              <svg
                viewBox="0 0 16 16"
                width="16"
                height="16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 3L13 13M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>

          <nav
            aria-label="Mobile links"
            className="flex flex-1 flex-col justify-center px-6 py-8"
          >
            <ul className="divide-y divide-[#3A3B3E] border-y border-[#3A3B3E]">
              {SITE_CONTENT.navLinks.map((link, idx) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className="flex items-center justify-between py-5 font-display text-3xl font-bold tracking-[-1px] text-[#F2EFE8] transition-colors duration-200 hover:text-[#E5483D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] tracking-[1.5px] text-[#E5483D]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
};
