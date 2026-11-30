import React from 'react';

interface CineMindLogoProps {
  size?: number;
  className?: string;
}

/**
 * Bespoke CINE MIND emblem: Cinema Aperture + Play Prism + Neural Spark Node
 */
export default function CineMindLogo({ size = 34, className = '' }: CineMindLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cmRingGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00D1B2" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#E75A3C" />
        </linearGradient>
        <linearGradient id="cmPrismGrad" x1="22" y1="18" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00D1B2" />
          <stop offset="100%" stopColor="#E75A3C" />
        </linearGradient>
      </defs>

      {/* Deep Obsidian Rounded Squircle Backdrop */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#0B0F17" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="15.25" stroke="url(#cmRingGrad)" strokeOpacity="0.45" strokeWidth="1.5" />

      {/* Outer Cinema Aperture Arc */}
      <circle
        cx="32"
        cy="32"
        r="20"
        stroke="url(#cmRingGrad)"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeDasharray="96 28"
      />

      {/* Inner Neural Play Prism */}
      <path
        d="M26 21.5C26 20.1 27.55 19.25 28.75 19.98L45.2 29.98C46.35 30.68 46.35 32.35 45.2 33.05L28.75 43.05C27.55 43.78 26 42.93 26 41.53V21.5Z"
        fill="url(#cmPrismGrad)"
      />

      {/* Neural Mind Node Dots */}
      <circle cx="48" cy="17" r="3.2" fill="#00D1B2" />
      <circle cx="16" cy="47" r="2.6" fill="#E75A3C" />
    </svg>
  );
}
