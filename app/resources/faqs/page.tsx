import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Container, CTA } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.faqs;

export const metadata: Metadata = page.Metadata;

export default function FAQs() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#f6fbfa] py-14 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div data-reveal="arch" className="relative mx-auto hidden aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl shadow-xl shadow-rose/10 sm:block lg:sticky lg:top-28">
            <Image src={page.image} alt={page.imageAlt} fill sizes="(min-width: 1024px) 35vw, 90vw" className="object-cover" />
          </div>
          <div className="space-y-4">
          {shared.faqs.map((f, i) => (
            <details key={f.q} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties} className="group rounded-2xl border border-rose/25 bg-white p-6 open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-semibold text-plum">
                {f.q}
                <span className="text-2xl text-rose transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 leading-relaxed text-ink/80">{f.a}</p>
            </details>
          ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
