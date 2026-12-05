import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONTENT } from '../content';
import { Reveal } from './Reveal';
import { DarkSectionHeader } from './DarkSectionHeader';

const PlusToggleIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
  <svg
    viewBox="0 0 16 16"
    width="16"
    height="16"
    fill="none"
    aria-hidden="true"
    className={`text-[#E5483D] transition-transform duration-200 motion-reduce:transition-none ${
      isOpen ? 'rotate-45' : 'rotate-0'
    }`}
  >
    <path
      d="M8 2.5V13.5M2.5 8H13.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    />
  </svg>
);

const UpRightArrowIcon: React.FC = () => (
  <svg
    viewBox="0 0 16 16"
    width="13"
    height="13"
    fill="none"
    aria-hidden="true"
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

export const Experience: React.FC = () => {
  const { experience } = SITE_CONTENT;
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full bg-[#111214] text-[#F2EFE8] py-[80px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <DarkSectionHeader
            id="experience-heading"
            heading={experience.heading}
            subtitle={experience.subtitle}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 border-y border-[#3A3B3E] divide-y divide-[#3A3B3E]">
            {experience.items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `exp-panel-${item.id}`;

              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleRow(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group relative w-full text-left py-[30px] md:py-[38px] md:min-h-[128px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E5483D]"
                  >
                    <div className="grid grid-cols-1 gap-y-2 pr-9 md:pr-0 md:grid-cols-[29%_40%_1fr_auto] md:items-center md:gap-x-6">
                      {/* Column 1: Date range */}
                      <div className="font-mono text-[11px] uppercase tracking-[1px] text-[#A8A29A] tabular-nums">
                        {item.dateRange}
                      </div>

                      {/* Column 2: Company & Location/Mode */}
                      <div>
                        <h3 className="font-display text-[26px] sm:text-[30px] font-bold leading-[1.12] tracking-[-0.5px] text-[#F2EFE8] transition-colors duration-200 group-hover:text-[#E5483D] motion-reduce:transition-none">
                          {item.company}
                        </h3>
                        <p className="mt-1.5 text-[12px] text-[#A8A29A]">
                          {item.subline}
                        </p>
                      </div>

                      {/* Column 3: Role */}
                      <div className="pt-1 md:pt-0 text-[15px] font-medium text-[#F2EFE8]">
                        {item.role}
                      </div>

                      {/* Column 4: Red + toggle icon (top right on mobile, far right centered on desktop) */}
                      <div className="absolute top-[30px] right-0 md:static flex items-center justify-end">
                        <PlusToggleIcon isOpen={isOpen} />
                      </div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 'auto', opacity: 1 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.25,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-[34px] md:grid md:grid-cols-[29%_40%_1fr_auto] md:gap-x-6">
                          <div className="md:col-start-2 md:col-span-2 text-[15px] leading-[1.65] text-[#B5B0A8]">
                            <p>{item.summary}</p>

                            <ul className="mt-4 space-y-2">
                              {item.bullets.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-3"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-[#E5483D]"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            {item.link && (
                              <div className="mt-5">
                                <a
                                  href={item.link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#E5483D] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D]"
                                >
                                  <span>{item.link.label}</span>
                                  <UpRightArrowIcon />
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
