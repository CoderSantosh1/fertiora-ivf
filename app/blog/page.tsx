import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import PostGrid from "@/components/blog/PostGrid";
import { pages } from "@/data";

const page = pages.blog;

export const metadata: Metadata = page.Metadata;

export default function Blog() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <PostGrid />
      <CTA />
    </>
  );
}
