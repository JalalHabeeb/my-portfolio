import React from "react";

// Decorative: the link around it carries the accessible name.
const Logo = ({ className }: { className?: string }) => {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <circle cx="256" cy="256" r="256" fill="#1746A2" />
      <g transform="translate(25.6 26.5) scale(0.9)">
        <path
          d="M 176 120 L 346 120 L 346 300 A 90 90 0 0 1 166 300"
          fill="none"
          stroke="#F7EFE3"
          strokeWidth="56"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="256" cy="296" r="31" fill="#F5A524" />
      </g>
    </svg>
  );
};

export default Logo;
