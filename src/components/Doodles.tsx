import React from 'react';

interface DoodleProps {
  className?: string;
}

/** Four-point hand-drawn sparkle SVG used lightly as a pastel accent. */
export const SparkleDoodle: React.FC<DoodleProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 3C16.6 10.5 21.5 15.4 29 16C21.5 16.6 16.6 21.5 16 29C15.4 21.5 10.5 16.6 3 16C10.5 15.4 15.4 10.5 16 3Z"
      fill="currentColor"
      fillOpacity="0.35"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Subtle hand-drawn squiggly underline for hero emphasis. */
export const SquiggleUnderline: React.FC<DoodleProps> = ({ className = 'w-full h-3' }) => (
  <svg
    viewBox="0 0 220 14"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M2 9.5C28 3.5 52 12 78 7C104 2 130 11.5 156 6.5C182 1.5 202 9.5 218 5"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

/** Light hand-drawn dashed loop / orbit around the hero monogram. */
export const OrbitCircleDoodle: React.FC<DoodleProps> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle
      cx="120"
      cy="120"
      r="110"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeDasharray="6 8"
      strokeLinecap="round"
    />
  </svg>
);

/** Minimal hand-drawn curved arrow accent. */
export const CurvedArrowDoodle: React.FC<DoodleProps> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M8 12C17 11 28 16 33 32M33 32L25 28M33 32L37 24"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Tiny inline sparkle glyph for marquee separators. */
export const MarqueeSparkle: React.FC<DoodleProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M10 1.5C10.5 6.8 13.2 9.5 18.5 10C13.2 10.5 10.5 13.2 10 18.5C9.5 13.2 6.8 10.5 1.5 10C6.8 9.5 9.5 6.8 10 1.5Z"
      fill="currentColor"
    />
  </svg>
);
