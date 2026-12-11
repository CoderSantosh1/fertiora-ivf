import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Button } from "@/components/ui";
import { pages, shared } from "@/data";

export default function LatestPosts() {
  const { Blog } = pages.home;
  const [featured, ...more] = shared.posts.slice(0, Blog.limit);
  return (
    <section className="bg-mist pt-14 sm:pt-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={Blog.eyebrow} title={Blog.title} accent={Blog.accent} />
          <Button href={Blog.button.href} variant="outline">{Blog.button.label} →</Button>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <article data-reveal="left">
            <Link href={`/blog/${featured.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image src={featured.image} alt={featured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-rose-deep">{featured.category} · {featured.read}</p>
              <h3 className="mt-2 text-2xl font-bold leading-snug transition group-hover:text-rose-deep sm:text-3xl">{featured.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/75">{featured.excerpt}</p>
             
            </Link>
          </article>
          <ul className="divide-y divide-rose/20">
            {more.map((p, i) => (
              <li key={p.slug} data-reveal="right" style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="py-5 first:pt-0">
                <Link href={`/blog/${p.slug}`} className="group flex gap-4 sm:gap-5">
                  <div className="relative aspect-square w-24 shrink-0 self-start overflow-hidden rounded-xl sm:aspect-[4/3] sm:w-48">
                    <Image src={p.image} alt={p.title} fill sizes="(min-width: 640px) 12rem, 6rem" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-rose-deep">{p.category} · {p.read}</p>
                    <h3 className="mt-1.5 text-base font-bold leading-snug transition group-hover:text-rose-deep sm:text-xl">{p.title}</h3>
                    <p className="mt-2 text-xs text-ink/60">{p.author} · {p.date}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
