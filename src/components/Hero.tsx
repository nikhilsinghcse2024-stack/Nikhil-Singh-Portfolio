import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONTENT } from '../content';

const RightArrowIcon: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 18 14"
    width="16"
    height="12"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M1 7H16M16 7L11 2M16 7L11 12"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

const UpRightArrowIcon: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 16 16"
    width="14"
    height="14"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { hero } = SITE_CONTENT;

  const lineAnim = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative w-full min-h-[calc(100vh-4rem)] bg-[#111214] text-[#F2EFE8] flex flex-col justify-end overflow-hidden pt-20 sm:pt-28 pb-10 sm:pb-12"
    >
      {/* Decorative outlined ghost text behind the bottom of the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-1 md:bottom-[-0.04em] z-0"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 text-center">
          <span className="hero-ghost-text block font-display font-extrabold uppercase text-[clamp(42px,13.2vw,172px)] leading-[0.92] tracking-[-0.02em] whitespace-nowrap">
            {hero.ghostText}
          </span>
        </div>
      </div>

      {/* Main Hero Content (positioned in lower half on desktop) */}
      <div className="relative z-[1] mx-auto w-full max-w-[1200px] px-5 sm:px-8 my-auto pt-8 sm:pt-16">
        <div className="w-full">
          {/* Top small eyebrow row */}
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[1.5px] text-[#A8A29A]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#E5483D] shrink-0"
            />
            <span>{hero.locationEyebrow}</span>
          </div>

          {/* Giant 3-line stacked headline (single h1) */}
          <h1
            style={{ textWrap: 'normal' }}
            className="mt-6 font-display font-extrabold text-[clamp(25px,7.4vw,112px)] leading-[1.02] sm:leading-[0.95] tracking-[-0.035em] lg:tracking-[-4px] text-[#F2EFE8]"
          >
            {hero.headlineLines.map((line, idx) => (
              <span
                key={line}
                className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
              >
                <motion.span
                  {...lineAnim(idx * 0.08)}
                  className={`block ${
                    idx === 0
                      ? 'md:whitespace-nowrap'
                      : 'whitespace-nowrap'
                  }`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Short intro paragraph */}
          <p className="mt-[40px] max-w-[600px] text-[20px] sm:text-[22px] leading-[1.45] text-[#F2EFE8]/90">
            {hero.intro}
          </p>

          {/* Primary & Secondary square buttons */}
          <div className="mt-[32px] flex flex-col sm:flex-row sm:items-center gap-[20px]">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex h-[46px] w-full sm:w-auto items-center justify-center gap-[14px] bg-[#F2EFE8] text-[#111214] rounded-none px-[24px] text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#E5483D] motion-reduce:transition-none"
            >
              <span>{hero.primaryCta.label}</span>
              <RightArrowIcon className="shrink-0 transition-transform duration-200 group-hover:translate-x-[4px] motion-reduce:transition-none motion-reduce:transform-none" />
            </a>

            <a
              href={hero.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[46px] w-full sm:w-auto items-center justify-center gap-[14px] border border-[#F2EFE8]/70 bg-transparent text-[#F2EFE8] rounded-none px-[24px] text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#F2EFE8] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#E5483D] motion-reduce:transition-none"
            >
              <span>{hero.secondaryCta.label}</span>
              <UpRightArrowIcon className="shrink-0 transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:transform-none" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom-right SCROLL indicator (z-1 above ghost text) */}
      <div className="relative z-[1] mx-auto w-full max-w-[1200px] px-5 sm:px-8 pt-10 flex justify-end">
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="inline-flex flex-col items-end gap-2.5 text-[#A8A29A] hover:text-[#F2EFE8] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D]"
        >
          <span className="font-mono text-[11px] uppercase tracking-[1.5px]">
            SCROLL ↓
          </span>
          <span
            aria-hidden="true"
            className="relative h-8 w-px bg-[#3A3B3E] overflow-hidden mr-1"
          >
            <span className="animate-scroll-line absolute inset-x-0 top-0 h-1/2 bg-[#E5483D]" />
          </span>
        </a>
      </div>
    </section>
  );
};
