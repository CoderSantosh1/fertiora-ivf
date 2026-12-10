import type { Metadata } from "next";
import Image from "next/image";
import CountUp from "@/components/CountUp";
import PageHero from "@/components/PageHero";
import { Button, Container, CTA, PhotoTile, SectionHeading } from "@/components/ui";
import { pages } from "@/data";

const page = pages.about;

export const metadata: Metadata = page.Metadata;

export default function About() {
  const { Story, Values } = page;
  return (
    <>
      <PageHero {...page.PageBanner} />

      <section className="relative overflow-hidden bg-[#f6fbfa]">
        <div data-reveal="left" className="relative aspect-[1070/1125] w-full lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[52%]">
          <Image src={Story.image} alt={Story.imageAlt} fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover object-right" />
        </div>
        <Container className="relative flex items-center py-14 lg:min-h-[40rem] lg:justify-end">
          <div data-reveal="right" className="lg:w-[42%]">
            <SectionHeading title={Story.title} accent={Story.accent} text={Story.text} />
            <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
              {Story.stats.map(({ value, label }) => (
                <div key={label} className="rounded-t-full rounded-b-2xl border border-gold/60 px-1 pb-4 pt-8">
                  <dt className="font-serif text-2xl font-bold text-rose-deep sm:text-3xl"><CountUp value={value} /></dt>
                  <dd className="text-xs uppercase tracking-wider text-ink/60">{label}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8"><Button href={Story.button.href}>{Story.button.label} →</Button></div>
          </div>
        </Container>
      </section>

      <section className="bg-sand/60 py-14 sm:py-24">
        <Container>
          <SectionHeading center title={Values.title} accent={Values.accent} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {Values.items.map((v, i) => (
              <div key={v.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties}>
                <PhotoTile image={v.image} alt={v.title}>
                  <h3 className="text-2xl font-bold !text-white">{v.title}</h3>
                  <p className="mt-1 text-sm text-white/85">{v.text}</p>
                </PhotoTile>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
