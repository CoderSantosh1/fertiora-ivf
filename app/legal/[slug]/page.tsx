import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import LegalText from "@/components/legal/LegalText";
import { common, pages } from "@/data";

const { items, note, bannerImage } = pages.legal;

// every slug is prerendered below, so reading params outside <Suspense> is fine
export const instant = false;

export function generateStaticParams() {
  return items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: items.find((p) => p.slug === slug)?.title };
}

export default async function Legal({ params }: PageProps<"/legal/[slug]">) {
  const { slug } = await params;
  const page = items.find((p) => p.slug === slug);
  if (!page) notFound();

  return (
    <>
      <PageHero image={bannerImage} eyebrow={common.Header.logoText} title={page.title} breadcrumbs={[{ label: page.title }]} />
      <LegalText text={page.text} note={note} />
    </>
  );
}
