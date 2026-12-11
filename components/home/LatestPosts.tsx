import Image from "next/image";
import Link from "next/link";
import { Button, Container, SectionHeading } from "@/components/ui";
import { pages, shared } from "@/data";

const shortDate = (d: string) => d.replace(/^([A-Za-z]{3})[a-z]*/, "$1");
const kicker = "font-semibold uppercase leading-5 tracking-[0.08em]";

export default function LatestPosts() {
  const { Blog } = pages.home;
  const [featured, ...more] = shared.posts.slice(0, Blog.limit);
  return (
    <section className="bg-mist py-14 lg:py-[6.875rem]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={Blog.eyebrow} title={Blog.title} accent={Blog.accent} />
          <Button href={Blog.button.href} variant="outline">{Blog.button.label} →</Button>
        </div>
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-2">
          <article data-reveal="left" className="flex">
            <Link href={`/blog/${featured.slug}`} className="group relative flex min-h-[28rem] w-full flex-col justify-end overflow-hidden rounded-[28px] p-3 shadow-soft sm:min-h-[36rem] sm:p-5">
              <Image src={featured.image} alt={featured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-plum/55" />
              <div className="relative flex flex-col gap-2.5 rounded-[22px] border border-white/20 bg-plum/45 p-5 text-white backdrop-blur-[14px] sm:px-7 sm:py-6">
                <p className={`${kicker} text-sm text-blush`}>{featured.category} • {featured.read}</p>
                <h3 className="text-xl font-bold leading-snug !text-white sm:text-[28px] sm:leading-[38px]">{featured.title}</h3>
                <p className="leading-[26px] text-white/85">{featured.excerpt}</p>
                <p className="font-semibold">Read article →</p>
              </div>
            </Link>
          </article>
          <ul className="flex flex-col gap-5">
            {more.map((p, i) => (
              <li key={p.slug} data-reveal="right" style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="flex flex-1">
                <Link href={`/blog/${p.slug}`} className="lift group flex w-full items-center gap-4 rounded-3xl border border-line bg-white p-3 sm:gap-[22px] sm:p-4">
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-[150px] sm:w-[176px]">
                    <Image src={p.image} alt={p.title} fill sizes="(min-width: 640px) 176px, 96px" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="min-w-0">
                    <p className={`${kicker} text-xs text-rose sm:text-sm`}>{p.category} • {p.read.replace(" read", "")}</p>
                    <h3 className="mt-2 text-base font-bold leading-snug transition group-hover:text-rose-deep sm:text-xl sm:leading-7">{p.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm">{p.author?.split(",")[0]} · {shortDate(p.date)}</p>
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
