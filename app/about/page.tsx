import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import Story from "@/components/about/Story";
import Values from "@/components/about/Values";
import { pages } from "@/data";

const page = pages.about;

export const metadata: Metadata = page.Metadata;

export default function About() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <Story />
      <Values />
      <CTA />
    </>
  );
}
