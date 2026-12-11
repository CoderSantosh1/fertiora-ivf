"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button, Container, Eyebrow } from "@/components/ui";
import type { PagesData } from "@/data/types";

export default function Services({ eyebrow, title, accent, text, button, image, imageAlt, badge, team, active: start, items }: PagesData["home"]["Services"]) {
  const [active, setActive] = useState(start);
  return (
    <section className="bg-plum py-14 lg:py-[7.5rem]">
      <Container>
        <div data-reveal="blur" className="grid gap-6 lg:grid-cols-[1fr_27.5rem] lg:items-end">
          <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 className="text-3xl font-bold leading-[1.2] !text-white sm:text-4xl lg:text-[3.125rem]">
              {title} <span className="block font-normal text-rose">{accent}</span>
            </h2>
          </div>
          <div>
         
            <div className="mt-7"><Button href={button.href}>{button.label} →</Button></div>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[660fr_580fr] lg:items-center lg:gap-14">
          <ol className="flex flex-col gap-2">
            {items.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} data-reveal="left" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                  <Link
                    href={s.href}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`flex items-center gap-4 border-b transition-colors sm:gap-7 ${on ? "rounded-3xl border-transparent bg-rose p-5 sm:p-7" : "border-white/10 px-2 py-5"}`}
                  >
                    <span className={`font-serif text-lg ${on ? "text-white" : "text-rose"}`}>0{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-serif font-bold leading-snug text-white ${on ? "text-2xl sm:text-[28px]" : "text-xl sm:text-2xl"}`}>{s.title}</span>
                      {on && <span className="mt-1.5 block leading-[26px] text-white/90">{s.text}</span>}
                    </span>
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full sm:h-[52px] sm:w-[52px] ${on ? "bg-white" : "border border-white/25"}`}>
                      <Image src={on ? "/images/figma/arrow-dark.svg" : "/images/figma/arrow.svg"} alt="" width={20} height={20} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>

          <div data-reveal="wipe" className="relative flex min-h-[26rem] flex-col items-start justify-between gap-4 overflow-hidden rounded-[36px] p-4 sm:p-6 lg:h-[40rem]">
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <p className="relative flex items-center gap-2 self-end rounded-full bg-white py-2.5 pl-4 pr-[1.125rem] text-sm font-semibold leading-[22px] text-plum">
              <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-rose" />
              {badge}
            </p>
            <div className="relative rounded-3xl bg-plum/45 px-5 py-4 text-white backdrop-blur-md sm:px-6 sm:py-[1.375rem]">
              <p className="font-semibold leading-6">{team.title}</p>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {team.members.map((m) => <li key={m} className="rounded-full bg-white/15 px-3 py-1.5 text-sm leading-[22px]">{m}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
