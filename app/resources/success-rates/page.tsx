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
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal="arch" className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl shadow-xl shadow-rose/10">
            <Image src={page.image} alt={page.imageAlt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          </div>
          <div>
          <div className="space-y-7 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
            {shared.successRates.map((r) => (
              <div key={r.age}>
                <div className="mb-2 flex justify-between text-sm font-medium">
                  <span>{r.age}</span>
                  <span className="text-rose-deep">{r.rate}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-rose-soft" role="img" aria-label={`${r.age}: ${r.rate}%`}>
                  <div className="grow-bar h-full rounded-full bg-gradient-to-r from-rose to-rose-deep" style={{ width: `${r.rate}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink/60">
            {page.disclaimer}
          </p>
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
