import type { Metadata } from "next";
import { Button, Container, CTA, PageHero, PhotoTile } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.locations;

export const metadata: Metadata = page.Metadata;

export default function Locations() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#faf7f1] py-14 sm:py-20">
        <Container className="space-y-6">
          {shared.locations.map((l) => (
            <article key={l.city} data-reveal="zoom">
              <PhotoTile image={l.image} alt={l.city} sizes="(min-width: 1280px) 1200px, 100vw" className="min-h-[22rem] sm:min-h-[28rem]">
                {l.flagship && <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-rose-deep">{page.flagshipLabel}</span>}
                <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold !text-white sm:text-4xl">{l.city}</h2>
                    <p className="mt-1 text-sm text-white/85">{l.address} · {l.hours}</p>
                  </div>
                  <Button href={page.button.href}>{page.button.label}</Button>
                </div>
              </PhotoTile>
            </article>
          ))}
        </Container>
      </section>
      <CTA />
    </>
  );
}
