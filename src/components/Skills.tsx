import React from 'react';
import { SITE_CONTENT } from '../content';
import { Reveal } from './Reveal';
import { DarkSectionHeader } from './DarkSectionHeader';

export const Skills: React.FC = () => {
  const { skills } = SITE_CONTENT;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full bg-[#111214] text-[#F2EFE8] py-[80px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <DarkSectionHeader
            id="skills-heading"
            heading={skills.heading}
            subtitle={skills.subtitle}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-[60px]">
            {skills.groups.map((group) => (
                <div key={group.id} className="flex flex-col">
                  {/* Top row: label left */}
                  <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase leading-none">
                    <span className="tracking-[1.5px] text-[#E5483D]">
                      {group.label}
                    </span>
                  </div>

                  {/* Big heading */}
                  <h3 className="mt-[28px] font-display text-[32px] sm:text-[38px] font-bold leading-[1.08] tracking-[-1px] text-[#F2EFE8]">
                    {group.title}
                  </h3>

                  {/* One-line description */}
                  <p className="mt-[14px] text-[15px] leading-[1.6] text-[#B5B0A8]">
                    {group.description}
                  </p>

                  {/* Hairline-divided skill rows with 6px red square bullets */}
                  <ul className="mt-[50px] divide-y divide-[#3A3B3E]">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex min-h-[36px] items-center gap-3 py-2 text-[15px] text-[#F2EFE8]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-[6px] w-[6px] shrink-0 bg-[#E5483D]"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
