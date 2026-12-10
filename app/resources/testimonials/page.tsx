import type { Metadata } from "next";
import { Container, CTA, PageHero, PhotoTile, Rating } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.testimonials;

export const metadata: Metadata = page.Metadata;

export default function Testimonials() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#f7ede5] py-14 sm:py-20">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shared.testimonials.map((t, i) => (
            <figure key={t.name} data-reveal style={{ "--d": `${(i % 3) * 130}ms` } as React.CSSProperties}>
              <PhotoTile image={t.image} alt={t.name} className="min-h-[28rem]">
                <Rating value={t.rating} />
                <blockquote className="mt-2 font-serif text-lg font-semibold leading-snug">“{t.text}”</blockquote>
                <figcaption className="mt-3 text-sm text-white/80"><strong className="text-white">{t.name}</strong> · {t.note}</figcaption>
              </PhotoTile>
            </figure>
          ))}
        </Container>
      </section>
      <CTA />
    </>
  );
}
