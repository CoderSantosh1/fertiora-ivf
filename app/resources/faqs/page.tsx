import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import FaqList from "@/components/resources/FaqList";
import { pages } from "@/data";

const page = pages.faqs;

export const metadata: Metadata = page.Metadata;

export default function FAQs() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <FaqList />
      <CTA />
    </>
  );
}
