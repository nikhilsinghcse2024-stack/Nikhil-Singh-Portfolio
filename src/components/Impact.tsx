import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { SITE_CONTENT } from '../content';
import { Reveal } from './Reveal';
import { DarkSectionHeader } from './DarkSectionHeader';

const CountUpNumber: React.FC<{ value: number; suffix: string }> = ({
  value,
  suffix,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? value : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    const duration = 1200;
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      <span>{displayValue}</span>
      <span className="text-[#E5483D]">{suffix}</span>
    </span>
  );
};

export const Impact: React.FC = () => {
  const { impact } = SITE_CONTENT;

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="w-full bg-[#111214] text-[#F2EFE8] py-[80px] border-b border-[#3A3B3E]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <DarkSectionHeader
            id="impact-heading"
            heading={impact.heading}
            subtitle={impact.subtitle}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#3A3B3E]">
            {impact.stats.map((stat, idx) => {
              // Responsive interior hairline borders for 1-col, 2x2, and 4-col layouts
              let borderClasses = '';
              if (idx === 0) {
                borderClasses =
                  'border-b sm:border-r lg:border-b-0 border-[#3A3B3E]';
              } else if (idx === 1) {
                borderClasses =
                  'border-b lg:border-b-0 lg:border-r border-[#3A3B3E]';
              } else if (idx === 2) {
                borderClasses =
                  'border-b sm:border-b-0 sm:border-r border-[#3A3B3E]';
              }

              return (
                <div
                  key={stat.id}
                  className={`group px-[28px] py-[40px] flex flex-col justify-between ${borderClasses}`}
                >
                  <div>
                    {/* Index with growing 2px red underline on hover */}
                    <div className="inline-block">
                      <span className="font-mono text-[11px] uppercase tracking-[1px] text-[#E5483D] tabular-nums">
                        {stat.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 block h-[2px] w-full bg-[#E5483D] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 motion-reduce:transition-none"
                      />
                    </div>

                    {/* Big Count-up Number */}
                    <p className="mt-6 font-display font-extrabold text-[clamp(56px,6vw,88px)] leading-none tracking-[-3px] text-[#F2EFE8]">
                      <CountUpNumber value={stat.value} suffix={stat.suffix} />
                    </p>

                    {/* Label */}
                    <p className="mt-5 text-[15px] text-[#B5B0A8]">
                      {stat.label}
                    </p>
                  </div>

                  {/* Hairline + Caption */}
                  <div className="mt-6 pt-4 border-t border-[#3A3B3E]">
                    <p className="font-mono text-[11px] text-[#A8A29A]">
                      {stat.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
