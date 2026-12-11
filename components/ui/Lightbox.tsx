"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Photo = { image: string; label: string };

const arrow = "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-plum shadow-soft transition hover:bg-rose hover:text-white sm:h-14 sm:w-14";

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/** Full screen photo viewer with previous / next arrows. Open while index is not null. */
export function Lightbox({ items, index, onChange }: { items: Photo[]; index: number | null; onChange: (i: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const open = index !== null;
  const go = (step: number) => index !== null && onChange((index + step + items.length) % items.length);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (index === null) return null;
  const photo = items[index];

  return (
    <dialog
      ref={dialog}
      aria-label={photo.label}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(moved) > 50) go(moved > 0 ? -1 : 1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-plum/95 p-0 text-white"
    >
      {/* clicking the dark area closes the viewer */}
      <div className="absolute inset-0" onClick={() => onChange(null)} aria-hidden />
      <figure className="pointer-events-none absolute inset-x-3 bottom-4 top-20 flex flex-col gap-3 sm:inset-x-24">
        <div className="relative flex-1">
          <Image key={photo.image} src={photo.image} alt={photo.label} fill sizes="100vw" className="object-contain" />
        </div>
        <figcaption className="text-center font-semibold" aria-live="polite">
          {photo.label} <span className="text-white/60">· {index + 1} / {items.length}</span>
        </figcaption>
      </figure>
      <button type="button" aria-label="Close" onClick={() => onChange(null)} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-rose">
        <Icon d="M6 6l12 12M18 6 6 18" />
      </button>
      <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={`${arrow} left-3 sm:left-6`}>
        <Icon d="M19 12H5m6-6-6 6 6 6" />
      </button>
      <button type="button" aria-label="Next photo" onClick={() => go(1)} className={`${arrow} right-3 sm:right-6`}>
        <Icon d="M5 12h14m-6-6 6 6-6 6" />
      </button>
    </dialog>
  );
}
