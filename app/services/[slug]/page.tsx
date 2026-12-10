import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { Container, CTA, ImageBand, PhotoCard, SectionHeading } from "@/components/ui";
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
      <PageHero variant="full" image={page.bannerImage} eyebrow={page.eyebrow} title={item.shortTitle} text={item.tagline} breadcrumbs={[{ label: page.breadcrumb }, { label: item.shortTitle }]} />

      {/* arch photo beside a numbered list */}
      <section className="bg-[#f6fbfa] py-14 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="arch" className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-t-full">
            <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 40vw, 90vw" className="kenburns object-cover" />
          </div>
          <div>
            <SectionHeading {...page.steps} />
            <ol className="mt-8">
              {item.steps.map((s, i) => (
                <li key={s.title} data-reveal="right" style={{ "--d": `${i * 140}ms` } as React.CSSProperties} className="flex items-center gap-6 border-t border-gold/40 py-5">
                  <span className="font-serif text-3xl font-bold text-rose">0{i + 1}</span>
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                </li>
              ))}
            </ol>
            <ul className="mt-6 flex flex-wrap gap-3">
              {item.highlights.map((h) => (
                <li key={h} data-reveal="zoom" className="rounded-full bg-rose-soft px-4 py-2 text-sm font-medium text-plum">{h}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ImageBand image={item.image} title={page.ideal.title} accent={page.ideal.accent} button={page.button} />
      <section className="bg-[#f6fbfa] py-8">
        <Container>
          <ul className="flex flex-wrap justify-center gap-3">
            {item.idealFor.map((x) => (
              <li key={x} data-reveal className="rounded-full border border-rose/40 bg-white px-5 py-2.5 text-sm font-medium text-plum">{x}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-sand/60 py-14 sm:py-20">
        <Container>
          <SectionHeading center {...page.more} />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {others.map((o, i) => (
              <PhotoCard index={i} key={o.slug} href={`/services/${o.slug}`} src={o.image} title={o.shortTitle} />
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
