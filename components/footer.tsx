import React from "react";

const Footer = () => {
  return (
    <footer className="mx-auto mb-10 mt-12 sm:mt-16 max-w-[68rem] px-4 text-muted sm:px-8">
      <small className="mb-2 block text-xs">
        &copy; {new Date().getFullYear()} Jalal. All rights reserved.
      </small>
      <p className="text-xs">
        <span className="font-semibold">About this website:</span> built with
        React & Next.js (App Router & Server Actions), TypeScript, Tailwind CSS,
        Framer Motion, React Email & Resend, Vercel hosting
      </p>
    </footer>
  );
};

export default Footer;
