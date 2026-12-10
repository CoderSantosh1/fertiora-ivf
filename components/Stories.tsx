"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PagesData, Testimonial } from "@/data/types";

type Props = PagesData["home"]["Testimonials"] & { items: Testimonial[]; star: string; ratingAria: string };

/** One story at a time, centre stage, with every family's photo to pick from. */
export default function Stories({ items, star, ratingAria, button, previous, next, goTo }: Props) {
  const [active, setActive] = useState(0);
  const move = (offset: number) => setActive((i) => (i + offset + items.length) % items.length);
  const story = items[active];
  const arrow = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/60 text-white transition hover:bg-rose";

  return (
    <div className="mt-12">
      <div data-reveal="zoom">
        <figure key={story.name} className="fade-in grid items-center gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16">
          <div className="mx-auto w-full max-w-xs rounded-t-full border border-gold/60 p-2.5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
              <Image src={story.image} alt={story.name} fill sizes="20rem" className="object-cover" />
            </div>
          </div>
          <div className="text-center md:text-left">
            <span aria-hidden className="block h-12 font-serif text-8xl leading-none text-rose">“</span>
            <blockquote className="mt-4 font-serif text-2xl font-semibold leading-snug sm:text-3xl lg:text-4xl">{story.text}</blockquote>
            <p className="mt-6 text-xl text-gold" role="img" aria-label={`${story.rating} ${ratingAria}`}>{star.repeat(story.rating)}</p>
            <figcaption className="mt-3">
              <strong className="block text-lg">{story.name}</strong>
              <span className="text-sm text-white/65">{story.note}</span>
            </figcaption>
          </div>
        </figure>
      </div>

      <div className="mt-12 flex items-center justify-center gap-2 sm:gap-4">
        <button type="button" onClick={() => move(-1)} className={arrow} aria-label={previous}>←</button>
        <div className="flex min-w-0 flex-wrap justify-center gap-2 sm:gap-3">
          {items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${goTo} ${i + 1}: ${t.name}`}
              aria-current={i === active}
              className={`relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-plum transition sm:h-16 sm:w-16 ${i === active ? "ring-rose" : "opacity-50 ring-transparent hover:opacity-100"}`}
            >
              <Image src={t.image} alt="" fill sizes="4rem" className="object-cover" />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => move(1)} className={arrow} aria-label={next}>→</button>
      </div>

      <p className="mt-8 text-center">
        <Link href={button.href} className="text-sm font-semibold text-rose hover:underline">{button.label} →</Link>
      </p>
    </div>
  );
}
