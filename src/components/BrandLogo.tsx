import React from 'react';
import { SITE_CONTENT } from '../content';

interface BrandLogoProps {
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ onClick }) => {
  return (
    <a
      href="#home"
      aria-label="Nikhil Singh, home"
      onClick={(e) => {
        onClick?.();
        if (!window.location.hash.startsWith('#/')) {
          e.preventDefault();
          window.history.replaceState(null, '', '#home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }}
      className="group inline-flex items-center gap-[14px] shrink-0 overflow-visible rounded-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#E5483D]"
    >
      {/* Handwritten signature "NS" with red underline under initials only */}
      <span className="relative inline-block shrink-0 pr-[6px]">
        <span
          aria-hidden="true"
          style={{
            fontFamily:
              "'Mrs Saint Delafield', 'Herr Von Muellerhoff', cursive",
          }}
          className="pointer-events-none select-none block whitespace-nowrap text-[40px] min-[480px]:text-[46px] font-normal leading-none tracking-[-1px] text-[#F2EFE8]"
        >
          NS
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-[4px] bottom-[4px] min-[480px]:bottom-[5px] h-[3px] bg-[#E5483D]"
        />
      </span>

      {/* Name Text */}
      <span className="font-display font-extrabold uppercase text-[16px] min-[480px]:text-[20px] leading-none tracking-[-0.5px] text-[#F2EFE8] whitespace-nowrap">
        {SITE_CONTENT.brandName}
      </span>
    </a>
  );
};
