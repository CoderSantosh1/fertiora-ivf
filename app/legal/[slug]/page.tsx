import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { Container } from "@/components/ui";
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
      <PageHero variant="center" image={bannerImage} eyebrow={common.Header.logoText} title={page.title} breadcrumbs={[{ label: page.title }]} />
      <section className="py-12 sm:py-20">
        <Container className="max-w-3xl">
          <div className="space-y-5 text-base leading-8 text-ink/85">
            {page.text.map((para) => <p key={para}>{para}</p>)}
          </div>
          <p className="mt-10 rounded-2xl bg-rose-soft p-5 text-sm text-plum">{note}</p>
        </Container>
      </section>
    </>
  );
}
