import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
};

const SectionHeading = ({ children }: SectionHeadingProps) => {
  return (
    <h2 className="mb-6 sm:mb-8 whitespace-nowrap font-display text-3xl font-bold tracking-tight sm:text-4xl">
      {children}
      {/* The dot from the logo, as a full stop. */}
      <span
        aria-hidden="true"
        className="ml-1.5 inline-block h-2.5 w-2.5 rounded-full bg-neon"
      />
    </h2>
  );
};

export default SectionHeading;
