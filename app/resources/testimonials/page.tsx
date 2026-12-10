import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Container, CTA, PhotoTile, Rating } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.testimonials;

export const metadata: Metadata = page.Metadata;

export default function Testimonials() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-plum py-14 sm:py-24">
        <Container className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {shared.testimonials.map((t, i) => (
            <figure key={t.name} data-reveal="zoom" style={{ "--d": `${(i % 3) * 130}ms` } as React.CSSProperties} className="mb-6 break-inside-avoid">
              <PhotoTile image={t.image} alt={t.name} className={i % 3 === 0 ? "min-h-[34rem]" : i % 3 === 1 ? "min-h-[26rem]" : "min-h-[30rem]"}>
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
