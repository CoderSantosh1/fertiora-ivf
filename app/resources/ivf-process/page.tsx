import type { Metadata } from "next";
import { ArchStep, Container, CTA, ImageBand, PageHero } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages["ivf-process"];

export const metadata: Metadata = page.Metadata;

export default function Process() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#faf7f1] py-14 sm:py-24">
        <Container>
          <ol className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {shared.processSteps.map((s, i) => <ArchStep key={s.title} index={i} {...s} />)}
          </ol>
        </Container>
      </section>
      <ImageBand {...page.Band} />
      <CTA />
    </>
  );
}
