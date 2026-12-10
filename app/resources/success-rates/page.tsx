import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Container, CTA } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages["success-rates"];

export const metadata: Metadata = page.Metadata;

export default function SuccessRates() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#faf7f1] py-14 sm:py-24">
        <Container>
          <ul className="flex flex-wrap justify-center gap-6 sm:gap-8">
            {shared.successRates.map((r, i) => (
              <li key={r.age} data-reveal="zoom" style={{ "--d": `${i * 130}ms` } as React.CSSProperties} className="w-36 text-center sm:w-48">
                <div className="lift grid aspect-square place-items-center rounded-full p-3 shadow-lg shadow-rose/10" style={{ background: `conic-gradient(var(--color-rose) ${r.rate}%, var(--color-rose-soft) 0)` }}>
                  <div className="grid h-full w-full place-items-center rounded-full bg-[#faf7f1]">
                    <span className="font-serif text-3xl font-bold text-plum sm:text-5xl">{r.rate}%</span>
                  </div>
                </div>
                <p className="mt-4 font-serif text-lg font-semibold text-plum">{r.age}</p>
              </li>
            ))}
          </ul>
          <div data-reveal="arch" className="relative mt-14 h-64 overflow-hidden rounded-t-[999px] rounded-b-3xl sm:h-96">
            <Image src={page.image} alt={page.imageAlt} fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
          </div>
          <p className="mt-5 text-center text-xs text-ink/60">{page.disclaimer}</p>
        </Container>
      </section>
      <CTA />
    </>
  );
}
