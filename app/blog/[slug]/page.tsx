import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTA } from "@/components/ui";
import PostArticle from "@/components/blog/PostArticle";
import RelatedPosts from "@/components/blog/RelatedPosts";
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
      <PostArticle post={post} author={page.author} backLink={page.backLink} />
      <RelatedPosts title={page.relatedTitle} posts={related} />
      <CTA />
    </>
  );
}
