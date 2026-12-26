import React from "react";

// The logo's J without its background, drawn in on load (app/globals.css).
const HeroMark = ({ className }: { className?: string }) => {
  return (
    <svg viewBox="136 90 240 330" className={className} aria-hidden="true">
      <path
        className="mark-line stroke-accent dark:stroke-ink"
        d="M 176 120 L 346 120 L 346 300 A 90 90 0 0 1 166 300"
        pathLength={1}
        fill="none"
        strokeWidth="56"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="mark-dot fill-neon" cx="256" cy="296" r="31" />
    </svg>
  );
};

export default HeroMark;
