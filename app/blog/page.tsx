import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Container, CTA, PhotoTile } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.blog;

export const metadata: Metadata = page.Metadata;

export default function Blog() {
  const [first, ...rest] = shared.posts;
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="bg-[#faf7f1] py-14 sm:py-20">
        <Container>
          <div data-reveal="zoom">
            <PhotoTile href={`/blog/${first.slug}`} image={first.image} alt={first.title} sizes="(min-width: 1280px) 1200px, 100vw" className="min-h-[24rem] sm:min-h-[30rem]">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/80">{first.category}</p>
              <h2 className="mt-2 max-w-2xl text-2xl font-bold !text-white sm:text-4xl">{first.title}</h2>
              <p className="mt-3 text-sm font-semibold text-white">{page.readMore} →</p>
            </PhotoTile>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <article key={p.slug} data-reveal style={{ "--d": `${(i % 3) * 130}ms` } as React.CSSProperties}>
                <PhotoTile href={`/blog/${p.slug}`} image={p.image} alt={p.title}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/80">{p.category}</p>
                  <h2 className="mt-1 text-xl font-bold !text-white">{p.title}</h2>
                </PhotoTile>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
