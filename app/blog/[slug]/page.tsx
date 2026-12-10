import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, CTA, PhotoTile } from "@/components/ui";
import { pages, shared } from "@/data";

const page = pages["blog-detail"];
const { posts } = shared;

// every slug is prerendered below, so reading params outside <Suspense> is fine
export const instant = false;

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
        <header className="relative isolate flex min-h-[26rem] items-end overflow-hidden sm:min-h-[34rem]">
          <Image src={post.image} alt={post.title} fill priority sizes="100vw" className="kenburns -z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-plum/90 via-plum/40 to-plum/10" aria-hidden />
          <Container className="rise w-full py-10 sm:py-14">
            <Link href={page.backLink.href} className="text-sm text-white/80 hover:text-white">{page.backLink.label}</Link>
            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-white/80">{post.category} · {post.read}</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight !text-white sm:text-4xl lg:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-white/70">{post.author ?? page.author} · {post.date}</p>
          </Container>
        </header>
        <Container className="max-w-3xl py-12 sm:py-16">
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
              <div key={p.slug} data-reveal style={{ "--d": `${i * 140}ms` } as React.CSSProperties}>
                <PhotoTile href={`/blog/${p.slug}`} image={p.image} alt={p.title}>
                  <h3 className="text-lg font-bold !text-white">{p.title}</h3>
                </PhotoTile>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
