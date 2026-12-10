import type { Metadata } from "next";
import { Container, CTA, ImageBand, PageHero, PhotoCard } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.doctors;

export const metadata: Metadata = page.Metadata;

export default function Doctors() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#faf7f1] py-14 sm:py-24">
        <Container className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
          {shared.doctors.map((d, i) => (
            <PhotoCard index={i} key={d.name} src={d.image} title={d.name} sub={d.years} />
          ))}
        </Container>
      </section>
      <ImageBand {...page.Band} />
      <CTA />
    </>
  );
}
