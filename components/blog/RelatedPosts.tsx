import { Container, PhotoTile } from "@/components/ui";
import type { Post } from "@/data/types";

export default function RelatedPosts({ title, posts }: { title: string; posts: Post[] }) {
  return (
    <section className="bg-sand/60 py-14 sm:py-20">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <div key={p.slug} data-reveal style={{ "--d": `${i * 140}ms` } as React.CSSProperties}>
              <PhotoTile href={`/blog/${p.slug}`} image={p.image} alt={p.title}>
                <h3 className="text-lg font-bold !text-white">{p.title}</h3>
              </PhotoTile>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
