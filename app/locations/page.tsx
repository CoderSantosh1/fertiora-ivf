import type { Metadata } from "next";
import Image from "next/image";
import { Button, Container, CTA, PageHero } from "@/components/ui";
import { common, pages, shared } from "@/data";

const page = pages.locations;

export const metadata: Metadata = page.Metadata;

export default function Locations() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="py-14 sm:py-24">
        <Container className="grid gap-6 md:grid-cols-3">
          {shared.locations.map((l, i) => (
            <article key={l.city} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="overflow-hidden rounded-3xl border border-rose/20 bg-white shadow-sm">
              <div className="relative aspect-[3/2]">
                <Image src={l.image} alt={l.city} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                {l.flagship && <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-rose-deep">{page.flagshipLabel}</span>}
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold">{l.city}</h2>
                <p className="mt-3 text-sm">{common.Icons.address} {l.address}</p>
                <p className="mt-1 text-sm">{common.Icons.phone} <a href={`tel:${l.phone.replace(/[^+\d]/g, "")}`} className="hover:text-rose-deep">{l.phone}</a></p>
                <p className="mt-1 text-sm">{common.Icons.hours} {l.hours}</p>
                <div className="mt-5"><Button href={page.button.href} variant="outline">{page.button.label}</Button></div>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <CTA />
    </>
  );
}
