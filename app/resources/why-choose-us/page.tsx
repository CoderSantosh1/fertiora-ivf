import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import Stats from "@/components/home/Stats";
import CardGrid from "@/components/resources/CardGrid";
import { pages } from "@/data";

const page = pages["why-choose-us"];

export const metadata: Metadata = page.Metadata;

export default function WhyChooseUs() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <Stats />
      <CardGrid {...page.Cards} />
      <CTA />
    </>
  );
}
