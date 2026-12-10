import type { Metadata } from "next";
import Image from "next/image";
import { Container, CTA, PageHero } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages["ivf-process"];

export const metadata: Metadata = page.Metadata;

export default function Process() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div data-reveal="arch" className="relative mx-auto hidden aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl shadow-xl shadow-rose/10 sm:block lg:sticky lg:top-28">
            <Image src={page.image} alt={page.imageAlt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          </div>
          <ol className="relative space-y-8 border-l-2 border-rose/30 pl-8 sm:pl-12">
            {shared.processSteps.map((s, i) => (
              <li key={s.title} data-reveal="right" className="relative">
                <span className="absolute -left-[3.15rem] flex h-10 w-10 items-center justify-center rounded-full bg-rose font-serif text-lg text-white ring-4 ring-cream sm:-left-[4.15rem]">{i + 1}</span>
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <p className="mt-2 leading-relaxed text-ink/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CTA />
    </>
  );
}
