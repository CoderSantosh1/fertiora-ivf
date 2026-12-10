"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PagesData, Testimonial } from "@/data/types";

type Props = PagesData["home"]["Testimonials"] & { items: Testimonial[]; star: string; ratingAria: string };

/** One large story and two small ones; arrows and dots rotate through all of them. */
export default function Stories({ items, star, ratingAria, button, storyLink, previous, next, goTo }: Props) {
  const [start, setStart] = useState(0);
  const at = (offset: number) => items[(start + offset + items.length) % items.length];
  const move = (offset: number) => setStart((s) => (s + offset + items.length) % items.length);
  const main = at(0);

  const stars = (value: number) => (
    <p className="text-gold" role="img" aria-label={`${value} ${ratingAria}`}>{star.repeat(value)}</p>
  );
  const arrow = "grid h-9 w-9 place-items-center rounded-full border border-rose/40 text-rose-deep transition hover:bg-rose hover:text-white";

  return (
    <div className="mt-10">
      <div className="grid gap-5 lg:grid-cols-2">
        <div data-reveal="left">
          <figure key={main.name} className="fade-in relative flex h-full min-h-[30rem] flex-col justify-end overflow-hidden rounded-2xl shadow-lg shadow-rose/10">
            <Image src={main.image} alt={main.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
            <div className="relative m-3 mt-56 rounded-xl bg-[#fbf1ed]/95 p-5 sm:m-5 sm:mt-56 sm:p-6">
              <span aria-hidden className="absolute -top-7 left-4 font-serif text-7xl leading-none text-rose">“</span>
              <blockquote className="font-serif text-base font-semibold leading-relaxed text-plum sm:text-lg">{main.text}</blockquote>
              <div className="mt-3">{stars(main.rating)}</div>
              <figcaption className="mt-2 text-sm text-ink/70"><strong className="text-plum">{main.name}</strong> — {main.note}</figcaption>
              <Link href={button.href} className="shine mt-4 inline-block rounded-full border border-rose/40 bg-white px-4 py-2 text-xs font-semibold text-plum">{storyLink}</Link>
            </div>
          </figure>
        </div>

        <div className="grid gap-5">
          {[at(1), at(2)].map((t, i) => (
            <div key={i} data-reveal="right" style={{ "--d": `${i * 150}ms` } as React.CSSProperties}>
              <figure key={t.name} className="fade-in lift grid h-full overflow-hidden rounded-2xl bg-white shadow-sm sm:grid-cols-[45%_1fr]">
                <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-56">
                  <Image src={t.image} alt={t.name} fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col justify-center p-5">
                  <span aria-hidden className="h-6 font-serif text-5xl leading-none text-rose">“</span>
                  <blockquote className="mt-1 font-serif text-lg font-semibold leading-snug text-plum">{t.text}</blockquote>
                  <div className="mt-3">{stars(t.rating)}</div>
                  <figcaption className="mt-2 text-sm"><strong className="block text-plum">{t.name}</strong><span className="text-ink/60">{t.note}</span></figcaption>
                </div>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <button type="button" onClick={() => move(-1)} className={arrow} aria-label={previous}>←</button>
          <button type="button" onClick={() => move(1)} className={arrow} aria-label={next}>→</button>
        </div>
        <div className="flex">
          {items.map((t, i) => (
            <button key={t.name} type="button" onClick={() => setStart(i)} aria-label={`${goTo} ${i + 1}`} aria-current={i === start} className="p-1.5">
              <span className={`block h-2 rounded-full transition-all ${i === start ? "w-6 bg-rose" : "w-2 bg-rose/30"}`} />
            </button>
          ))}
        </div>
        <Link href={button.href} className="text-sm font-semibold text-rose-deep hover:underline">{button.label} →</Link>
      </div>
    </div>
  );
}
