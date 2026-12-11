import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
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
        <PageHero
          eyebrow={`${post.category} · ${post.read}`}
          title={post.title}
          text={`${post.author ?? page.author} · ${post.date}`}
          breadcrumbs={[{ label: page.backLink.label.replace(/^←\s*/, ""), href: page.backLink.href }]}
          image={post.image}
          imageAlt={post.title}
        />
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
