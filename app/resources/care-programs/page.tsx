import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import CardGrid from "@/components/resources/CardGrid";
import { pages } from "@/data";

const page = pages["care-programs"];

export const metadata: Metadata = page.Metadata;

export default function CarePrograms() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <CardGrid {...page.Cards} />
      <CTA />
    </>
  );
}
