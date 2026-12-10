import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { Container, PageHero } from "@/components/ui";
import { common, pages, shared } from "@/data";

const page = pages.contact;

export const metadata: Metadata = page.Metadata;

export default function Contact() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div data-reveal="left"><ContactForm {...page.Form} /></div>
          <aside data-reveal="right" className="space-y-5">
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl sm:block"><Image src={page.image} alt={page.imageAlt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" /></div>
            {shared.locations.map((l) => (
              <div key={l.city} className="rounded-3xl border border-rose/25 p-6">
                <h2 className="text-lg font-bold">{l.city}</h2>
                <p className="mt-2 text-sm">{common.Icons.address} {l.address}</p>
                <p className="mt-1 text-sm">{common.Icons.phone} {l.phone}</p>
                <p className="mt-1 text-sm">{common.Icons.hours} {l.hours}</p>
              </div>
            ))}
            <p className="text-sm text-ink/70">{common.Icons.email} {page.email}</p>
          </aside>
        </Container>
      </section>
    </>
  );
}
