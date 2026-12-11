import type { ReactNode } from "react";

export function Eyebrow({ children, className = "text-rose" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-4 flex items-center gap-2.5 text-sm font-semibold uppercase leading-5 tracking-[0.08em] ${className}`}>
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose" aria-hidden />
      {children}
    </p>
  );
}
