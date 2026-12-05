import React from 'react';
import { SITE_CONTENT } from '../content';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { footer } = SITE_CONTENT;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#111214] text-[#F2EFE8] border-t border-[#3A3B3E] py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-col items-start gap-3">
          <BrandLogo />
          <p className="font-mono text-[11px] tracking-[0.5px] text-[#A8A29A]">
            {footer.copyright}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="font-mono text-[11px] font-medium tracking-[1.5px] uppercase text-[#F2EFE8] hover:text-[#E5483D] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D] cursor-pointer"
        >
          {footer.backToTopLabel}
        </button>
      </div>
    </footer>
  );
};
