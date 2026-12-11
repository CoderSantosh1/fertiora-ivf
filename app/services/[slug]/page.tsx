import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import { CTA, ImageBand } from "@/components/ui";
import ServiceOverview from "@/components/services/ServiceOverview";
import IdealFor from "@/components/detail/IdealFor";
import MoreLinks from "@/components/detail/MoreLinks";
import { pages, shared } from "@/data";

const page = pages["service-detail"];
const { services } = shared;

// every slug is prerendered below, so reading params outside <Suspense> is fine
export const instant = false;

export function generateStaticParams() {
  return services.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = services.find((t) => t.slug === slug);
  return { title: item?.title ?? page.Metadata.title };
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const item = services.find((t) => t.slug === slug);
  if (!item) notFound();
  const others = services.filter((t) => t.slug !== slug);

  return (
    <>
      <PageHero image={item.image} imageAlt={item.title} eyebrow={page.eyebrow} title={item.shortTitle} text={item.tagline} breadcrumbs={[{ label: page.breadcrumb }, { label: item.shortTitle }]} />
      <ServiceOverview item={item} heading={page.steps} />
      <ImageBand image={item.image} title={page.ideal.title} accent={page.ideal.accent} button={page.button} />
      <IdealFor items={item.idealFor} className="bg-mist" />
      <MoreLinks heading={page.more} base="/services" items={others} />
      <CTA />
    </>
  );
}
