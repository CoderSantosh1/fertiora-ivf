import type { Metadata } from "next";
import Image from "next/image";
import { Container, CTA, PageHero } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages["success-rates"];

export const metadata: Metadata = page.Metadata;

export default function SuccessRates() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="relative isolate overflow-hidden py-16 sm:py-24">
        <Image src={page.image} alt={page.imageAlt} fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-plum/45" aria-hidden />
        <Container>
          <div data-reveal="zoom" className="mx-auto max-w-2xl space-y-7 rounded-3xl bg-cream/95 p-6 shadow-xl sm:p-10">
            {shared.successRates.map((r) => (
              <div key={r.age}>
                <div className="mb-2 flex justify-between text-sm font-medium">
                  <span>{r.age}</span>
                  <span className="font-serif text-xl font-bold text-rose-deep">{r.rate}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-rose-soft" role="img" aria-label={`${r.age}: ${r.rate}%`}>
                  <div className="grow-bar h-full rounded-full bg-gradient-to-r from-rose to-rose-deep" style={{ width: `${r.rate}%` }} />
                </div>
              </div>
            ))}
            <p className="text-xs text-ink/60">{page.disclaimer}</p>
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
