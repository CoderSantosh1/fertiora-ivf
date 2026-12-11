import Image from "next/image";
import type { Band as BandData } from "@/data/types";
import { Button } from "./Button";

/** Wide photo banner with a short headline and one button. */
export function ImageBand({ image, title, accent, button }: BandData) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={image} alt="" fill sizes="100vw" className="kenburns -z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-plum/70" aria-hidden />
      <div data-reveal="zoom" className="mx-auto flex min-h-[22rem] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center sm:min-h-[28rem]">
        <h2 className="text-3xl font-bold !text-white sm:text-5xl">
          {title} <span className="text-rose">{accent}</span>
        </h2>
        <div className="mt-8"><Button href={button.href}>{button.label}</Button></div>
      </div>
    </section>
  );
}
