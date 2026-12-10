import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/ui";
import { common, pages, shared } from "@/data";

const page = pages.contact;

export const metadata: Metadata = page.Metadata;

export default function Contact() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#faf7f1] py-14 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-stretch">
          <div data-reveal="left"><ContactForm {...page.Form} /></div>
          <aside data-reveal="right" className="relative min-h-80 overflow-hidden rounded-t-full rounded-b-3xl">
            <Image src={page.image} alt={page.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-cream/95 p-5 text-sm">
              <p>{common.Icons.email} <a href={`mailto:${page.email}`} className="font-semibold text-plum hover:text-rose-deep">{page.email}</a></p>
              <p className="mt-2">{common.Icons.phone} <a href={common.Footer.phoneHref} className="font-semibold text-plum hover:text-rose-deep">{common.Footer.phone}</a></p>
            </div>
          </aside>
        </Container>
      </section>

      <section id="locations" className="scroll-mt-24 bg-sand/60 py-14 sm:py-24">
        <Container>
          <SectionHeading center title={page.Locations.title} accent={page.Locations.accent} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {shared.locations.map((l, i) => (
              <article key={l.city} data-reveal style={{ "--d": `${i * 130}ms` } as React.CSSProperties} className="lift flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image src={l.image} alt={l.city} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  {l.flagship && <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-rose-deep">{page.Locations.flagshipLabel}</span>}
                </div>
                <div className="flex flex-1 flex-col items-start p-6">
                  <h3 className="text-xl font-bold">{l.city}</h3>
                  <p className="mt-3 text-sm">{common.Icons.address} {l.address}</p>
                  <p className="mt-1 text-sm">{common.Icons.phone} <a href={`tel:${l.phone.replace(/[^+\d]/g, "")}`} className="hover:text-rose-deep">{l.phone}</a></p>
                  <p className="mt-1 text-sm">{common.Icons.hours} {l.hours}</p>
                  <a href={page.Locations.button.href + encodeURIComponent(l.address)} target="_blank" rel="noopener noreferrer" className="shine mt-5 inline-flex rounded-full border-2 border-rose-deep px-6 py-2.5 text-sm font-semibold text-rose-deep transition hover:bg-rose-deep hover:text-white">
                    {page.Locations.button.label} →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
