import PageHero from "@/components/layout/PageHero";
import { Container } from "@/components/ui";
import type { Post, Link as LinkData } from "@/data/types";

export default function PostArticle({ post, author, backLink }: { post: Post; author: string; backLink: LinkData }) {
  return (
    <article>
      <PageHero
        eyebrow={`${post.category} · ${post.read}`}
        title={post.title}
        text={`${post.author ?? author} · ${post.date}`}
        breadcrumbs={[{ label: backLink.label.replace(/^←\s*/, ""), href: backLink.href }]}
        image={post.image}
        imageAlt={post.title}
      />
      <Container className="max-w-3xl py-12 sm:py-16">
        <div className="space-y-6 text-base leading-8 text-ink/85 sm:text-lg">
          {post.body.map((para, i) => <p key={i} data-reveal>{para}</p>)}
        </div>
      </Container>
    </article>
  );
}
