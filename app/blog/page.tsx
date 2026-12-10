import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, CTA, PageHero } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages.blog;

export const metadata: Metadata = page.Metadata;

export default function Blog() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {shared.posts.map((p, i) => (
            <article key={p.slug} data-reveal style={{ "--d": `${(i % 3) * 140}ms` } as React.CSSProperties}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-3xl"><Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-rose-deep">{p.category} · {p.read}</p>
                <h2 className="mt-2 text-xl font-bold transition group-hover:text-rose-deep">{p.title}</h2>
                <p className="mt-2 text-xs text-ink/50">{p.date}</p>
              </Link>
            </article>
          ))}
        </Container>
      </section>
      <CTA />
    </>
  );
}
