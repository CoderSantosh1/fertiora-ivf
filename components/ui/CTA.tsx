import Image from "next/image";
import Link from "next/link";
import { common } from "@/data";
import { Button } from "./Button";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";

export function CTA() {
  const cta = common.CtaBanner;
  return (
    <section className="bg-mist py-12 lg:pb-[6.875rem] lg:pt-10">
      <Container>
        <div data-reveal="zoom" className="relative isolate flex min-h-[31.25rem] flex-col justify-end overflow-hidden rounded-[2rem] px-6 py-10 sm:px-12 md:justify-center lg:rounded-[40px] lg:px-20">
          <Image src={cta.image} alt="" fill sizes="(min-width: 1440px) 1296px, 100vw" className="kenburns -z-20 object-cover object-[70%_center]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-plum/95 via-plum/70 to-plum/10 md:bg-gradient-to-r md:from-plum/95 md:via-plum/70 md:via-[42%] md:to-transparent md:to-75%" aria-hidden />
          <div className="max-w-[35rem]" data-reveal="left">
            <Eyebrow className="text-blush">{cta.eyebrow}</Eyebrow>
            <h2 className="text-4xl font-bold leading-[1.12] !text-white sm:text-6xl lg:text-[4rem]">
              {cta.title} <span className="block text-rose">{cta.accent}</span>
            </h2>
            <p className="mt-5 text-base leading-[30px] text-white/85 sm:text-lg">{cta.text}</p>
            <div data-reveal style={{ "--d": "350ms" } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href={cta.primary.href}>{cta.primary.label} →</Button>
              <Link href={cta.secondary.href} className="font-semibold text-white hover:text-blush">{cta.secondary.label} →</Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
