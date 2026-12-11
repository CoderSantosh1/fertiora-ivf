import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import TestimonialMosaic from "@/components/resources/TestimonialMosaic";
import { pages } from "@/data";

const page = pages.testimonials;

export const metadata: Metadata = page.Metadata;

export default function Testimonials() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <TestimonialMosaic />
      <CTA />
    </>
  );
}
