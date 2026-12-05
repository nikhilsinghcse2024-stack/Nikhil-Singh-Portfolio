import React from 'react';
import { SITE_CONTENT } from '../content';
import { Reveal } from './Reveal';
import { DarkSectionHeader } from './DarkSectionHeader';

const UpRightArrowIcon: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    width="16"
    height="16"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

export const Projects: React.FC = () => {
  const { projects } = SITE_CONTENT;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full bg-[#111214] text-[#F2EFE8] py-[80px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <DarkSectionHeader
            id="projects-heading"
            heading={projects.heading}
            subtitle={projects.subtitle}
            alignSubtitle="bottom"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-[28px] items-stretch">
            {projects.items.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col justify-between bg-transparent border border-[#3A3B3E] rounded-none p-[24px] transition-colors duration-200 hover:border-[#E5483D] focus-within:border-[#E5483D] motion-reduce:transition-none"
              >
                <div>
                  {/* Top row: 01 left, PROJECT / VENTURE right */}
                  <div className="flex items-center justify-between gap-4 font-mono text-[11px] leading-none">
                    <span className="text-[#E5483D] tabular-nums">
                      {item.number}
                    </span>
                    <span className="uppercase tracking-[1.5px] text-[#A8A29A]">
                      {item.tag}
                    </span>
                  </div>

                  {/* Title row */}
                  <div className="mt-[30px] flex items-center justify-between gap-4">
                    <h3 className="font-display text-[26px] sm:text-[28px] font-bold leading-[1.12] tracking-[-0.5px] text-[#F2EFE8]">
                      {item.name}
                    </h3>

                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${item.name} website`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#E5483D] transition-transform duration-200 hover:translate-x-[2px] hover:-translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D] motion-reduce:transition-none motion-reduce:transform-none"
                      >
                        <UpRightArrowIcon />
                      </a>
                    )}
                  </div>

                  {/* Description */}
                  <p className="mt-[28px] text-[15px] leading-[1.6] text-[#B5B0A8]">
                    {item.description}
                  </p>
                </div>

                {/* Tag chips pinned to bottom */}
                <div className="mt-auto pt-[28px] flex flex-wrap gap-[8px]">
                  {item.chips.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center border border-[#3A3B3E] rounded-none px-[9px] py-[5px] font-mono text-[10.5px] leading-none text-[#F2EFE8] whitespace-nowrap"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
