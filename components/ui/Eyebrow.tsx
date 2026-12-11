import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.1em] text-rose">
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
        <path d="M4 20c0-9 16-7 16-16M20 20c0-9-16-7-16-16M6.5 6.500h7M10.500 17.500h7M8.500 9h5M10.500 15h5" />
      </svg>
      {children}
    </p>
  );
}
