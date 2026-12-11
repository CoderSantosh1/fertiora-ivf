import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import { CTA, ImageBand } from "@/components/ui";
import TreatmentHighlights from "@/components/treatments/TreatmentHighlights";
import IdealFor from "@/components/detail/IdealFor";
import TreatmentSteps from "@/components/treatments/TreatmentSteps";
import MoreLinks from "@/components/detail/MoreLinks";
import { pages, shared } from "@/data";

const page = pages["treatment-detail"];
const { treatments } = shared;

// every slug is prerendered below, so reading params outside <Suspense> is fine
export const instant = false;

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = treatments.find((t) => t.slug === slug);
  return { title: item?.title ?? page.Metadata.title };
}

export default async function Page({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const item = treatments.find((t) => t.slug === slug);
  if (!item) notFound();
  const others = treatments.filter((t) => t.slug !== slug);

  return (
    <>
      <PageHero image={item.image} imageAlt={item.title} eyebrow={page.eyebrow} title={item.shortTitle} text={item.tagline} breadcrumbs={[{ label: page.breadcrumb }, { label: item.shortTitle }]} />
      <TreatmentHighlights item={item} />
      <ImageBand image={item.image} title={page.ideal.title} accent={page.ideal.accent} button={page.button} />
      <IdealFor items={item.idealFor} className="bg-sand/60" />
      <TreatmentSteps item={item} heading={page.steps} />
      <MoreLinks heading={page.more} base="/treatments" items={others} />
      <CTA />
    </>
  );
}
