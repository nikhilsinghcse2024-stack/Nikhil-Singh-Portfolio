import React from 'react';
import { SITE_CONTENT } from '../content';
import { Reveal } from './Reveal';
import { DarkSectionHeader } from './DarkSectionHeader';

export const About: React.FC = () => {
  const { about } = SITE_CONTENT;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-[#111214] text-[#F2EFE8] py-[80px] border-b border-[#3A3B3E]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <DarkSectionHeader
            id="about-heading"
            heading={about.heading}
            subtitle={about.subtitle}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-[40%_1fr] gap-10 lg:gap-[60px] items-start">
            {/* Left Column */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[1.5px] text-[#E5483D]">
                {about.label}
              </p>
              <h3 className="mt-5 font-display text-[32px] sm:text-[38px] font-bold leading-[1.1] tracking-[-1px] text-[#F2EFE8]">
                {about.leadHeading}
              </h3>
            </div>

            {/* Right Column */}
            <div>
              <p className="text-[17px] leading-[1.7] text-[#B5B0A8]">
                {about.paragraph
                  .split(
                    new RegExp(
                      `(${about.highlightedPhrases
                        .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
                        .join('|')})`,
                      'g'
                    )
                  )
                  .map((part, idx) =>
                    about.highlightedPhrases.includes(part) ? (
                      <span key={idx} className="text-[#F2EFE8]">
                        {part}
                      </span>
                    ) : (
                      <React.Fragment key={idx}>{part}</React.Fragment>
                    )
                  )}
              </p>

              {/* Hairline-bordered 2x2 Info Grid */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 border border-[#3A3B3E]">
                {about.infoCells.map((cell, idx) => {
                  const isTopRow = idx < 2;
                  const isLeftCol = idx % 2 === 0;
                  const isLast = idx === about.infoCells.length - 1;

                  return (
                    <div
                      key={cell.label}
                      className={`p-5 sm:p-6 ${
                        !isLast ? 'border-b border-[#3A3B3E]' : ''
                      } ${isTopRow ? 'sm:border-b sm:border-[#3A3B3E]' : 'sm:border-b-0'} ${
                        isLeftCol ? 'sm:border-r sm:border-[#3A3B3E]' : ''
                      }`}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[1px] text-[#A8A29A]">
                        {cell.label}
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.5] text-[#F2EFE8]">
                        {cell.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
