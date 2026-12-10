import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Container, PageHero, PhotoTile } from "@/components/ui";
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
            {shared.locations.map((l) => (
              <PhotoTile key={l.city} image={l.image} alt={l.city} sizes="(min-width: 1024px) 40vw, 100vw" className="min-h-52">
                <h2 className="text-xl font-bold !text-white">{l.city}</h2>
                <p className="mt-1 text-sm text-white/85">{l.address}</p>
                <p className="text-sm text-white/85">
                  <a href={`tel:${l.phone.replace(/[^+\d]/g, "")}`} className="hover:underline">{l.phone}</a>
                </p>
              </PhotoTile>
            ))}
            <p className="text-sm text-ink/70">{common.Icons.email} <a href={`mailto:${page.email}`} className="hover:text-rose-deep">{page.email}</a></p>
          </aside>
        </Container>
      </section>
    </>
  );
}
