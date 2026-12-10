import type { Metadata } from "next";
import Image from "next/image";
import { Container, CTA, PageHero, Rating } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.testimonials;

export const metadata: Metadata = page.Metadata;

export default function Testimonials() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shared.testimonials.map((t, i) => (
            <figure key={t.name} data-reveal style={{ "--d": `${(i % 3) * 140}ms` } as React.CSSProperties} className="lift overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-rose/10">
              <div className="relative aspect-[4/3]"><Image src={t.image} alt={t.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
              <div className="p-7">
              <Rating value={t.rating} />
              <blockquote className="mt-4 leading-relaxed text-ink/85">“{t.text}”</blockquote>
              <figcaption className="mt-6 text-sm"><strong className="text-plum">{t.name}</strong><br /><span className="text-rose-deep">{t.treatment}</span></figcaption>
              </div>
            </figure>
          ))}
        </Container>
      </section>
      <CTA />
    </>
  );
}
