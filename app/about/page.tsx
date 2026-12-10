import type { Metadata } from "next";
import Image from "next/image";
import { Container, CTA, PageHero, SectionHeading } from "@/components/ui";
import { pages } from "@/data";

const page = pages.about;

export const metadata: Metadata = page.Metadata;

export default function About() {
  const { Story, Values } = page;
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="py-14 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="relative mx-auto aspect-[1070/1125] w-full max-w-xl overflow-hidden rounded-3xl">
            <Image src={Story.image} alt={Story.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div data-reveal="right">
            <SectionHeading title={Story.title} accent={Story.accent} text={Story.text} />
            <dl className="mt-8 grid grid-cols-3 gap-2 text-center sm:gap-4">
              {Story.stats.map(({ value, label }) => (
                <div key={label} className="rounded-2xl bg-rose-soft/60 px-1 py-4 sm:px-4">
                  <dt data-count className="font-serif text-2xl font-bold text-rose-deep sm:text-3xl">{value}</dt>
                  <dd className="text-[10px] uppercase tracking-wider text-ink/60 sm:text-xs sm:tracking-widest">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
      <section className="bg-sand/60 py-14 sm:py-24">
        <Container>
          <SectionHeading center title={Values.title} accent={Values.accent} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {Values.items.map((v, i) => (
              <div key={v.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="rounded-3xl bg-white p-8 text-center shadow-sm">
                <span className="text-4xl">{v.icon}</span>
                <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-ink/75">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
