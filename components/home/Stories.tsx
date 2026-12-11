"use client";

import Image from "next/image";
import { useState } from "react";
import type { PagesData, Testimonial } from "@/data/types";

type Props = PagesData["home"]["Testimonials"] & { items: Testimonial[]; ratingAria: string };

/** Family stories card: the photos and card size stay put, only the words change. */
export default function Stories({ eyebrow, title, accent, items, score, caption, ratingAria, previous, next }: Props) {
  const [active, setActive] = useState(0);
  const move = (offset: number) => setActive((i) => (i + offset + items.length) % items.length);
  const photo = items[0]; // the same pictures for every story
  const arrow = "grid h-12 w-11 shrink-0 place-items-center rounded-xl shadow-md shadow-plum/5 transition";

  return (
    <div data-reveal="zoom" className="relative isolate grid gap-10 overflow-hidden rounded-[2rem] bg-sand px-6 py-10 sm:px-12 lg:grid-cols-[minmax(0,600fr)_minmax(0,440fr)_96px] lg:items-center lg:gap-12 lg:rounded-[40px] lg:py-24 lg:pl-[4.5rem] lg:pr-10">
      {/* faint grid fading out behind the heading */}
      <div aria-hidden className="absolute left-0 top-0 -z-10 h-[560px] w-[700px] max-w-full [background-image:linear-gradient(to_right,#2b1a290f_1px,transparent_1px),linear-gradient(to_bottom,#2b1a290f_1px,transparent_1px)] [background-size:52px_52px] [mask-image:radial-gradient(closest-side,#000,transparent)]" />

      <div>
        <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 py-2 pl-4 pr-[18px] text-sm font-semibold uppercase leading-5 tracking-[0.08em] text-rose-deep">
          <span className="h-2 w-2 rounded-full bg-rose" aria-hidden />
          {eyebrow}
        </p>
        <h2 className="mt-5 max-w-lg text-3xl font-bold leading-[1.2] sm:text-4xl xl:text-[3.125rem]">{title} {accent}</h2>
        <span aria-hidden className="mt-6 block h-20 font-serif text-[8.75rem] font-bold leading-[1] text-rose">“</span>
        {/* every story sits in the same grid cell, so the card is always as tall as the longest one */}
        <div className="grid" aria-live="polite">
          {items.map((t, i) => (
            <div key={t.name} aria-hidden={i !== active} className={`flex flex-col justify-between [grid-area:1/1] ${i === active ? "fade-in" : "invisible"}`}>
              <blockquote className="text-lg leading-8 sm:text-[21px] sm:leading-[38px]">{t.text}</blockquote>
              <p className="mt-8 border-t border-line pt-8 text-sm leading-[22px] sm:pl-20">
                <strong className="block font-serif text-[22px] font-bold leading-[30px] text-plum">{t.name}</strong>
                {t.note}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 sm:-mt-14 sm:justify-end">
          <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-white sm:mr-auto">
            <Image src={photo.avatar ?? photo.image} alt="" fill sizes="4rem" className="object-cover" />
          </span>
          <div className="relative flex gap-3">
            <button type="button" onClick={() => move(-1)} className={`${arrow} bg-white text-plum hover:bg-rose-deep`} aria-label={previous}>←</button>
            <button type="button" onClick={() => move(1)} className={`${arrow} bg-white text-plum hover:bg-rose-deep`} aria-label={next}>→</button>
          </div>
        </div>
      </div>

      <div className="relative aspect-[440/600] w-full overflow-hidden rounded-[2rem]">
        <Image src={photo.image} alt={photo.name} fill sizes="(min-width: 1024px) 440px, 100vw" className="object-cover" />
      </div>

      {/* rating, reading bottom-to-top on wide screens */}
      <div className="flex flex-wrap items-center justify-center gap-6 lg:flex-col lg:gap-8">
        <p className="max-w-[11rem] text-[15px] font-medium leading-6 lg:max-w-none lg:rotate-180 lg:[writing-mode:vertical-rl]">{caption}</p>
        <span className="h-10 w-px bg-line lg:h-px lg:w-20" aria-hidden />
        <div className="flex items-center gap-2.5" role="img" aria-label={`${score} ${ratingAria}`}>
          <span className="font-serif text-5xl font-bold leading-none text-plum lg:rotate-180 lg:text-[60px] lg:[writing-mode:vertical-rl]">{score}</span>
          <span className="flex gap-1.5 lg:flex-col">
            {[0, 1, 2, 3, 4].map((i) => <Image key={i} src="/images/figma/star.svg" alt="" width={18} height={18} className="twinkle" style={{ "--d": `${i * 300}ms` } as React.CSSProperties} />)}
          </span>
        </div>
      </div>
    </div>
  );
}
