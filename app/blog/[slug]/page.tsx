import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, CTA } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages["blog-detail"];
const { posts } = shared;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title ?? "Blog", description: post?.excerpt };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="travertine py-14 sm:py-20">
          <Container className="rise max-w-3xl">
            <Link href={page.backLink.href} className="text-sm text-rose-deep hover:underline">{page.backLink.label}</Link>
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-rose-deep">{post.category} · {post.read}</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-ink/60">{page.author} · {post.date}</p>
          </Container>
        </header>
        <Container className="max-w-3xl py-12 sm:py-16">
          <div data-reveal="zoom" className="relative mb-10 aspect-[3/2] overflow-hidden rounded-3xl"><Image src={post.image} alt={post.title} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" /></div>
          <div className="space-y-6 text-base leading-8 text-ink/85 sm:text-lg">
            {post.body.map((para, i) => <p key={i} data-reveal>{para}</p>)}
          </div>
        </Container>
      </article>
      <section className="bg-sand/60 py-14 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold sm:text-3xl">{page.relatedTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((p, i) => (
              <Link key={p.slug} data-reveal style={{ "--d": `${i * 140}ms` } as React.CSSProperties} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-lg">
                <div className="relative aspect-[3/2]"><Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" /></div>
                <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-rose-deep">{p.category}</p>
                <h3 className="mt-2 text-lg font-bold group-hover:text-rose-deep">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
