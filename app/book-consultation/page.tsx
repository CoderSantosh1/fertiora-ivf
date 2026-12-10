import type { Metadata } from "next";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";
import { Container, Eyebrow } from "@/components/ui";
import { common, pages, shared } from "@/data";

const page = pages["book-consultation"];

export const metadata: Metadata = page.Metadata;

export default function BookConsultation() {
  return (
    <section className="travertine py-10 sm:py-16">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <div className="rise"><Eyebrow>{page.eyebrow}</Eyebrow></div>
          <h1 className="rise text-4xl font-bold leading-[1.06] sm:text-5xl">
            {page.title} <span className="block text-rose">{page.accent}</span>
          </h1>
          <div data-reveal="arch" className="relative mt-6 aspect-[16/10] w-full max-w-md lg:mt-8 lg:aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl">
            <Image src={page.image} alt={page.imageAlt} fill priority sizes="(min-width: 1024px) 28rem, 90vw" className="kenburns object-cover" />
          </div>
          <ol className="mt-6 hidden max-w-md lg:block">
            {page.steps.map((s, i) => (
              <li key={s} data-reveal="right" style={{ "--d": `${i * 130}ms` } as React.CSSProperties} className="flex items-center gap-5 border-t border-gold/40 py-4">
                <span className="font-serif text-2xl font-bold text-rose">0{i + 1}</span>
                <span className="font-serif text-lg font-semibold text-plum">{s}</span>
              </li>
            ))}
          </ol>
          <p className="text-sm">{common.Icons.phone} <a href={common.Footer.phoneHref} className="font-semibold text-plum hover:text-rose-deep">{common.Footer.phone}</a></p>
        </div>
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <BookingForm {...page.Form} clinics={shared.locations.map((l) => l.city)} />
        </div>
      </Container>
    </section>
  );
}
