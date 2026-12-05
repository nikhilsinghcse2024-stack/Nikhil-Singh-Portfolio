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
      {/* Handwritten signature "NS" */}
      <span
        aria-hidden="true"
        style={{
          fontFamily:
            "'Mrs Saint Delafield', 'Herr Von Muellerhoff', cursive",
        }}
        className="pointer-events-none select-none inline-block pr-[6px] whitespace-nowrap text-[40px] min-[480px]:text-[46px] font-normal leading-none tracking-[-1px] text-[#F2EFE8]"
      >
        NS
      </span>

      {/* Name Text */}
      <span className="font-display font-extrabold uppercase text-[16px] min-[480px]:text-[20px] leading-none tracking-[-0.5px] text-[#F2EFE8] whitespace-nowrap">
        {SITE_CONTENT.brandName}
      </span>
    </a>
  );
};
