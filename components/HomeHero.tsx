"use client";

import Image from "next/image";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "./ui";
import type { PagesData } from "@/data/types";

const STAY = 6000;
const round = "grid h-11 w-11 shrink-0 place-items-center rounded-full text-plum transition hover:bg-rose hover:text-white";

/** Light, airy slider: the photo melts into a cream wall that holds the title. */
export default function HomeHero({ slides, button, previous, next, play, pause }: PagesData["home"]["Hero"]) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const running = playing && !reduced;
  const move = (step: number) => setActive((i) => (i + step + slides.length) % slides.length);
  const words = slides[active].title.split(" ");

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % slides.length), STAY);
    return () => clearTimeout(timer);
  }, [active, running, slides.length]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        className="travertine relative flex touch-pan-y flex-col overflow-hidden lg:h-[calc(100svh-5rem)] lg:max-h-[52rem] lg:min-h-[36rem]"
        onPanEnd={(_, info) => Math.abs(info.offset.x) > 60 && move(info.offset.x < 0 ? 1 : -1)}
      >
        {/* photos: on top on phones, melting in from the right on large screens */}
        <div className="relative h-[22rem] sm:h-[30rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[72%] lg:[mask-image:linear-gradient(to_right,transparent,#000_30%)]">
          {slides.map((slide, i) => (
            <div key={slide.image} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-[1400ms] ${i === active ? "opacity-100" : "opacity-0"}`}>
              <div className={`absolute inset-0 transition-transform duration-[7000ms] ease-out motion-reduce:transform-none motion-reduce:transition-none ${i === active ? "scale-100" : "scale-110"}`}>
                <Image src={slide.image} alt={slide.alt} fill priority={i === 0} sizes="(min-width: 1024px) 72vw, 100vw" draggable={false} className="object-cover" />
              </div>
            </div>
          ))}
        </div>

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-10 text-center sm:px-8 lg:py-0 lg:text-left">
          <div className="lg:w-[44%]">
            <h1 key={active} aria-label={slides[active].title} className="text-5xl font-bold leading-[1.08] sm:text-7xl xl:text-[5.75rem]">
              {words.map((word, i) => (
                // each word rises out of its own line
                <span key={i} aria-hidden className="mr-[0.08em] inline-block overflow-hidden pb-[0.14em] pr-[0.14em] align-bottom last:mr-0">
                  <motion.span className={`inline-block ${i === words.length - 1 ? "italic text-rose-deep" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
            {/* gold stroke that draws under each new title */}
            <svg key={`line-${active}`} aria-hidden viewBox="0 0 220 20" className="mx-auto mt-3 h-5 w-56 text-gold lg:mx-0" fill="none">
              <motion.path d="M3 14C50 3 110 2 150 9s52 5 67-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 1, ease: "easeInOut" }} />
            </svg>
            <div className="mt-7">
              <Button href={button.href}>{button.label}</Button>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mb-6 flex items-center gap-2 rounded-full border border-white/80 bg-white/75 p-2 shadow-xl shadow-plum/10 backdrop-blur-md sm:gap-3 lg:absolute lg:bottom-6 lg:right-8 lg:mb-0">
          <button type="button" onClick={() => move(-1)} className={`${round} max-sm:hidden`} aria-label={previous}>←</button>
          {slides.map((slide, i) => (
            <button key={slide.image} type="button" onClick={() => setActive(i)} aria-label={slide.title} aria-current={i === active} className="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14">
              <span className={`absolute inset-1 overflow-hidden rounded-full transition ${i === active ? "" : "opacity-60 hover:opacity-100"}`}>
                <Image src={slide.image} alt="" fill sizes="4rem" className="object-cover" />
              </span>
              {/* the ring fills while this photo is on screen */}
              {i === active && (
                <svg aria-hidden viewBox="0 0 40 40" className="absolute inset-0 -rotate-90 text-rose-deep" fill="none">
                  <motion.circle key={`${active}-${running}`} cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="2" initial={{ pathLength: running ? 0 : 1 }} animate={{ pathLength: 1 }} transition={{ duration: running ? STAY / 1000 : 0, ease: "linear" }} />
                </svg>
              )}
            </button>
          ))}
          <button type="button" onClick={() => move(1)} className={`${round} max-sm:hidden`} aria-label={next}>→</button>
          <button type="button" onClick={() => setPlaying((p) => !p)} className={`${round} motion-reduce:hidden`} aria-label={playing ? pause : play}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d={playing ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M7 4l13 8-13 8z"} />
            </svg>
          </button>
        </div>
      </motion.section>
    </MotionConfig>
  );
}
