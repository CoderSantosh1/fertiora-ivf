import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { Container, CTA, ImageBand, PhotoCard, SectionHeading } from "@/components/ui";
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
      <PageHero image={page.bannerImage} eyebrow={page.eyebrow} title={item.shortTitle} text={item.tagline} breadcrumbs={[{ label: page.breadcrumb }, { label: item.shortTitle }]} />

      {/* bento: one big photo, highlights around it */}
      <section className="bg-[#faf7f1] py-14 sm:py-20">
        <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <div data-reveal="arch" className="relative min-h-80 overflow-hidden rounded-t-full rounded-b-3xl sm:col-span-2 lg:row-span-2 lg:min-h-[30rem]">
            <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="kenburns object-cover" />
          </div>
          {item.highlights.map((h, i) => (
            <div key={h} data-reveal="zoom" style={{ "--d": `${i * 120}ms` } as React.CSSProperties} className={`lift flex min-h-36 flex-col justify-between rounded-3xl p-6 ${i % 3 === 0 ? "bg-plum text-white" : "bg-white text-plum shadow-sm"}`}>
              <span className="font-serif text-3xl text-rose">0{i + 1}</span>
              <p className="mt-4 font-serif text-lg font-semibold leading-snug">{h}</p>
            </div>
          ))}
        </Container>
      </section>

      <ImageBand image={item.image} title={page.ideal.title} accent={page.ideal.accent} button={page.button} />
      <section className="bg-sand/60 py-8">
        <Container>
          <ul className="flex flex-wrap justify-center gap-3">
            {item.idealFor.map((x) => (
              <li key={x} data-reveal className="rounded-full border border-rose/40 bg-white px-5 py-2.5 text-sm font-medium text-plum">{x}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-[#faf7f1] py-14 sm:py-20">
        <Container>
          <SectionHeading center {...page.steps} />
          <ol className="relative mt-10 flex flex-col gap-8 sm:flex-row sm:justify-between">
            <span aria-hidden className="absolute inset-x-[10%] top-8 hidden h-px bg-gold/50 sm:block" />
            {item.steps.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="relative flex-1 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/60 bg-[#faf7f1] font-serif text-xl text-rose">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-sand/60 py-14 sm:py-20">
        <Container>
          <SectionHeading center {...page.more} />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {others.map((o, i) => (
              <PhotoCard index={i} key={o.slug} href={`/treatments/${o.slug}`} src={o.image} title={o.shortTitle} />
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
