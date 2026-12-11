import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import SuccessRateRings from "@/components/resources/SuccessRateRings";
import { pages } from "@/data";

const page = pages["success-rates"];

export const metadata: Metadata = page.Metadata;

export default function SuccessRates() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <SuccessRateRings />
      <CTA />
    </>
  );
}
