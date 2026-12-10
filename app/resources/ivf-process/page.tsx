import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Container, CTA, ImageBand } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages["ivf-process"];

export const metadata: Metadata = page.Metadata;

export default function Process() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="overflow-hidden bg-[#faf7f1] py-14 sm:py-24">
        <Container>
          <ol className="relative space-y-10 md:space-y-4">
            <span aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px bg-gold/50 md:block" />
            {shared.processSteps.map((s, i) => (
              <li key={s.title} className="relative grid items-center gap-5 md:grid-cols-2 md:gap-24">
                <div data-reveal={i % 2 ? "right" : "left"} className={`mx-auto w-full max-w-xs ${i % 2 ? "md:order-last" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-full rounded-b-2xl shadow-lg shadow-rose/15">
                    <Image src={s.image} alt={s.title} fill sizes="20rem" className="object-cover transition duration-700 hover:scale-110" />
                  </div>
                </div>
                <div data-reveal className={`text-center ${i % 2 ? "md:text-right" : "md:text-left"}`}>
                  <h2 className="text-2xl font-bold sm:text-3xl">{s.title}</h2>
                  <p className="mt-2 text-ink/70">{s.text}</p>
                </div>
                <span aria-hidden className="absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-rose font-serif text-lg text-white ring-8 ring-[#faf7f1] md:grid">{i + 1}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <ImageBand {...page.Band} />
      <CTA />
    </>
  );
}
