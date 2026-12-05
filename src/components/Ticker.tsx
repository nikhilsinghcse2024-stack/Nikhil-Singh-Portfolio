import React from 'react';
import { SITE_CONTENT } from '../content';

export const Ticker: React.FC = () => {
  const keywords = SITE_CONTENT.tickerKeywords;
  const repeated = [...keywords, ...keywords, ...keywords, ...keywords];

  return (
    <div
      aria-label="Areas of work"
      className="marquee-wrapper w-full border-y border-[#3A3B3E] bg-[#111214] py-4 overflow-hidden select-none"
    >
      <div className="flex overflow-hidden">
        <div className="animate-marquee-scroll flex shrink-0 items-center gap-6 pr-6 will-change-transform">
          {repeated.map((item, idx) => (
            <React.Fragment key={`${item}-${idx}`}>
              <span className="font-mono text-[12px] uppercase tracking-[1.5px] text-[#F2EFE8] whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-[6px] w-[6px] shrink-0 bg-[#E5483D]"
              />
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
