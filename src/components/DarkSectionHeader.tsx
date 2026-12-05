import React from 'react';

interface DarkSectionHeaderProps {
  id: string;
  heading: string;
  subtitle: string;
  alignSubtitle?: 'top' | 'bottom';
  as?: 'h1' | 'h2';
}

export const DarkSectionHeader: React.FC<DarkSectionHeaderProps> = ({
  id,
  heading,
  subtitle,
  alignSubtitle = 'top',
  as = 'h2',
}) => {
  const HeadingTag = as;

  return (
    <header
      className={`flex flex-col md:flex-row md:justify-between gap-6 ${
        alignSubtitle === 'bottom' ? 'md:items-end' : 'md:items-start'
      }`}
    >
      <div>
        <HeadingTag
          id={id}
          className="font-display text-[clamp(40px,5vw,60px)] font-extrabold uppercase leading-none tracking-[-2px] text-[#F2EFE8]"
        >
          {heading}
        </HeadingTag>
        <div
          aria-hidden="true"
          className="mt-[14px] h-[4px] w-[74px] bg-[#E5483D]"
        />
      </div>

      <p
        className={`max-w-[280px] text-left md:text-right text-[13px] leading-[1.6] text-[#A8A29A] ${
          alignSubtitle === 'top' ? 'md:pt-1' : 'md:pb-0.5'
        }`}
      >
        {subtitle}
      </p>
    </header>
  );
};
