import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA, ImageBand } from "@/components/ui";
import ProcessTimeline from "@/components/resources/ProcessTimeline";
import { pages } from "@/data";

const page = pages["ivf-process"];

export const metadata: Metadata = page.Metadata;

export default function Process() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <ProcessTimeline />
      <ImageBand {...page.Band} />
      <CTA />
    </>
  );
}
