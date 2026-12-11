import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import Gallery from "@/components/home/Gallery";
import { pages } from "@/data";

const page = pages.gallery;

export const metadata: Metadata = page.Metadata;

export default function GalleryPage() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <Gallery {...pages.home.Gallery} heading={false} />
      <CTA />
    </>
  );
}
