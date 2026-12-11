"use client";

import Image from "next/image";
import { useState } from "react";
import { Container, Lightbox, SectionHeading } from "@/components/ui";
import type { PagesData } from "@/data/types";

// first photo is the tall tile and the sixth is wide, so six photos fill the grid with no gaps
const spans = ["col-span-2 lg:col-span-1 lg:row-span-2", "", "", "", "", "col-span-2"];
const delay = (i: number) => ({ "--d": `${i * 90}ms` }) as React.CSSProperties;

export default function Gallery({ heading = true, ...gallery }: PagesData["home"]["Gallery"] & { heading?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-cream py-14 lg:py-[6.875rem]">
      <Container>
        {heading && (
          <div className="mb-10 lg:mb-14">
            <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} accent={gallery.accent} />
          </div>
        )}
        <div className="grid auto-rows-[13rem] grid-cols-2 gap-3 sm:auto-rows-[16rem] sm:gap-4 lg:auto-rows-[18.625rem] lg:grid-cols-4 lg:gap-6">
          {gallery.items.map((item, i) => (
            <figure key={item.label} data-reveal="zoom" style={delay(i)} className={`group relative overflow-hidden rounded-[28px] ${spans[i] ?? ""}`}>
              <Image src={item.image} alt={item.label} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 100vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-transparent to-plum/55" />
              <figcaption className="absolute bottom-2 left-2 right-2 flex w-fit items-center gap-1.5 rounded-full border border-white/35 bg-white/[0.18] py-1 pl-2.5 pr-3 text-[11px] sm:gap-2 sm:py-1.5 sm:pl-3 sm:pr-3.5 font-semibold leading-[22px] text-white backdrop-blur-sm sm:bottom-5 sm:left-5 sm:text-sm">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                {item.label}
              </figcaption>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${item.label}`} className="absolute inset-0 cursor-zoom-in rounded-[28px]" />
            </figure>
          ))}
        </div>
      </Container>
      <Lightbox items={gallery.items} index={open} onChange={setOpen} />
    </section>
  );
}
