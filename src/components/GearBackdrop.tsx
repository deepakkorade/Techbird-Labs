import React from "react";

/**
 * Subtle gear motif for the Hero section, reflecting custom engineering & systems.
 */
export function GearBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Large subtle navy-tinted gear */}
      <svg
        viewBox="0 0 200 200"
        className="animate-gear-slow absolute -right-16 -top-12 h-80 w-80 text-white/[0.06] sm:h-[420px] sm:w-[420px]"
        fill="currentColor"
      >
        <path d="M92 14h16l4 20a68 68 0 0 1 17 7l16-12 12 12-12 16a68 68 0 0 1 7 17l20 4v16l-20 4a68 68 0 0 1-7 17l12 16-12 12-16-12a68 68 0 0 1-17 7l-4 20H92l-4-20a68 68 0 0 1-17-7l-16 12-12-12 12-16a68 68 0 0 1-7-17l-20-4V92l20-4a68 68 0 0 1 7-17L43 55l12-12 16 12a68 68 0 0 1 17-7l4-20Zm8 56a30 30 0 1 0 0 60 30 30 0 0 0 0-60Z" />
      </svg>

      {/* Secondary orange-tinted smaller gear */}
      <svg
        viewBox="0 0 200 200"
        className="animate-gear-reverse absolute bottom-4 right-24 hidden h-44 w-44 text-orange-soft/15 lg:block"
        fill="currentColor"
      >
        <path d="M92 14h16l4 20a68 68 0 0 1 17 7l16-12 12 12-12 16a68 68 0 0 1 7 17l20 4v16l-20 4a68 68 0 0 1-7 17l12 16-12 12-16-12a68 68 0 0 1-17 7l-4 20H92l-4-20a68 68 0 0 1-17-7l-16 12-12-12 12-16a68 68 0 0 1-7-17l-20-4V92l20-4a68 68 0 0 1 7-17L43 55l12-12 16 12a68 68 0 0 1 17-7l4-20Zm8 56a30 30 0 1 0 0 60 30 30 0 0 0 0-60Z" />
      </svg>
    </div>
  );
}
