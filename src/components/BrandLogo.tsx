import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', className = '' }) => {
  const wordmarkColor = variant === 'light' ? '#E9E4DF' : '#233653';
  const stemColor = '#D6A078';
  const leafFill = '#D6A078';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="8"
          stroke={stemColor}
          strokeWidth="1.5"
          fill={variant === 'light' ? 'rgba(233, 228, 223, 0.06)' : 'rgba(35, 54, 83, 0.04)'}
        />
        <path
          d="M18 27V15.5"
          stroke={stemColor}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M18 19.5C13.2 19.5 10.5 16.4 10.5 11.8C15.1 11.8 18 14.7 18 19.5Z"
          fill={leafFill}
        />
        <path
          d="M18 16.5C22.8 16.5 25.5 13.4 25.5 8.8C20.9 8.8 18 11.7 18 16.5Z"
          stroke={wordmarkColor}
          strokeWidth="1.8"
          fill={variant === 'light' ? '#233653' : '#E9E4DF'}
        />
      </svg>
      <span
        className="font-display text-lg font-bold tracking-[0.06em] whitespace-nowrap"
        style={{ color: wordmarkColor }}
      >
        GROWFLUENCE
      </span>
    </span>
  );
};
