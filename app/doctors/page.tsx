import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Container, CTA, ImageBand } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.doctors;

export const metadata: Metadata = page.Metadata;

export default function Doctors() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#faf7f1]">
        {shared.doctors.map((d, i) => (
          <article key={d.name} className={`py-10 sm:py-16 ${i % 2 ? "bg-sand/50" : ""}`}>
            <Container className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div data-reveal={i % 2 ? "right" : "left"} className={`mx-auto w-full max-w-sm rounded-t-full border border-gold/60 p-3 ${i % 2 ? "md:order-last" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
                  <Image src={d.image} alt={d.name} fill sizes="(min-width: 768px) 24rem, 90vw" className="object-cover transition duration-700 hover:scale-105" />
                </div>
              </div>
              <div data-reveal className="text-center md:text-left">
                <p className="font-serif text-6xl font-bold text-rose/40">0{i + 1}</p>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{d.name}</h2>
                <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-rose-deep">{d.role}</p>
                <span className="mt-6 inline-block rounded-full border border-gold/60 px-5 py-2 font-serif text-lg text-plum">{d.years}</span>
              </div>
            </Container>
          </article>
        ))}
      </section>
      <ImageBand {...page.Band} />
      <CTA />
    </>
  );
}
