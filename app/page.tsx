import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Stories from "@/components/Stories";
import CountUp from "@/components/CountUp";
import { Button, Container, CTA, Eyebrow, PhotoTile, SectionHeading } from "@/components/ui";
import { common, pages, shared } from "@/data";

export default function Home() {
  const { Hero, About, Treatments, Stats, Process, Services, Testimonials, Blog } = pages.home;
  const { treatments, services, testimonials, posts } = shared;
  const [featured, ...more] = posts.slice(0, Blog.limit);

  return (
    <>
      {/* HERO */}
      <PageHero {...Hero} />

      {/* STATS */}
      <section className="bg-plum py-10 text-white">
        <Container>
          <dl className="grid grid-cols-2 gap-y-8 text-center lg:grid-cols-4 lg:divide-x lg:divide-white/15">
            {Stats.items.map(({ value, label }, i) => (
              <div key={label} data-reveal="zoom" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <dt className="text-3xl font-extrabold text-rose sm:text-5xl"><CountUp value={value} /></dt>
                <dd className="mt-2 text-sm text-white/80">{label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ABOUT */}
      <section className="py-14 sm:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal="left" className="relative pb-10 pr-6 sm:pr-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src={About.image} alt={About.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 aspect-square w-2/5 overflow-hidden rounded-[2rem] border-8 border-white shadow-xl">
              <Image src={About.inset} alt="" fill sizes="18rem" className="object-cover" />
            </div>
          </div>
          <div data-reveal="right">
            <Eyebrow>{About.eyebrow}</Eyebrow>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {About.title} <span className="text-rose">{About.accent}</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed sm:text-lg">{About.text}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {About.badges.map((badge) => (
                <div key={badge.label} className="lift flex items-center gap-4 rounded-2xl bg-mist p-5 font-semibold text-plum">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-rose-deep shadow-sm">
                    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d={common.Icons.badges[badge.icon]} />
                    </svg>
                  </span>
                  {badge.label}
                </div>
              ))}
            </div>
            <div className="mt-9"><Button href={About.button.href}>{About.button.label} →</Button></div>
          </div>
        </Container>
      </section>

      {/* TREATMENTS: one large tile and four small */}
      <section className="bg-mist py-14 sm:py-24">
        <Container>
          <SectionHeading center {...Treatments} />
          <div className="mt-10 grid auto-rows-[14rem] gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {treatments.map((t, i) => (
              <div key={t.slug} data-reveal="zoom" style={{ "--d": `${i * 100}ms` } as React.CSSProperties} className={i ? "" : "sm:col-span-2 lg:row-span-2"}>
                <PhotoTile href={`/treatments/${t.slug}`} image={t.image} alt={t.title} className="h-full">
                  <h3 className={`font-bold !text-white ${i ? "text-xl" : "text-3xl"}`}>{t.shortTitle} →</h3>
                  <p className="mt-1 text-sm text-white/85">{t.tagline}</p>
                </PhotoTile>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="py-14 sm:py-24">
        <Container>
          <SectionHeading center {...Process} />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Process.steps.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties}>
                <article className="lift h-full overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-sm">
                  <div className="relative aspect-[4/3]">
                    <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <span className="inline-grid h-11 w-11 place-items-center rounded-xl bg-rose-soft font-extrabold text-rose-deep">0{i + 1}</span>
                    <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center"><Button href={Process.button.href} variant="outline">{Process.button.label} →</Button></div>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="travertine py-14 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
          <div>
            <SectionHeading eyebrow={Services.eyebrow} title={Services.title} accent={Services.accent} />
            <div data-reveal="zoom" className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl shadow-plum/15">
              <Image src={Services.image} alt={Services.imageAlt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover object-[center_45%]" />
            </div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {Services.rows.map((row, i) => {
              const service = services.find((s) => s.slug === row.slug)!;
              return (
                <li key={row.slug} data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                  <Link href={`/services/${row.slug}`} className="lift group flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm">
                    <span className="relative h-20 w-20 overflow-hidden rounded-2xl">
                      <Image src={row.image} alt="" fill sizes="5rem" className="object-cover transition duration-500 group-hover:scale-110" />
                    </span>
                    <h3 className="mt-5 text-xl font-bold">{service.shortTitle}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed">{row.text}</p>
                    <span aria-hidden className="mt-4 text-lg font-bold text-rose-deep transition group-hover:translate-x-2">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="overflow-hidden bg-plum py-14 text-white sm:py-24 [&_h2]:!text-white [&_h2+p]:!text-white/70">
        <Container>
          <SectionHeading center {...Testimonials} />
          <Stories {...Testimonials} items={testimonials} star={common.Icons.star} ratingAria={common.Labels.ratingAria} />
        </Container>
      </section>

      {/* BLOG */}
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

      <CTA />
    </>
  );
}
