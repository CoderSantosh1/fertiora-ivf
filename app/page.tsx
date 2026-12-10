import Image from "next/image";
import Link from "next/link";
import Stories from "@/components/Stories";
import CountUp from "@/components/CountUp";
import { Button, Container, CTA, Eyebrow, PhotoCard, SectionHeading } from "@/components/ui";
import { common, pages, shared } from "@/data";

const sparkles = [
  ["46%", "62%", 8, "0ms"], ["62%", "18%", 5, "900ms"], ["88%", "24%", 10, "1600ms"],
  ["94%", "58%", 6, "2400ms"], ["72%", "80%", 7, "500ms"], ["28%", "14%", 5, "2000ms"],
] as const;

export default function Home() {
  const { Hero, About, Treatments, Stats, Process, Services, Testimonials, Blog } = pages.home;
  const { treatments, services, testimonials, posts } = shared;
  const [featured, ...more] = posts.slice(0, Blog.limit);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f6eee1] bg-[linear-gradient(0deg,rgba(190,165,130,0.07)_0_1px,transparent_1px)] bg-[length:100%_40px]">
        {/* soft light on the left wall */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(255,255,255,0.75),transparent_60%)]" aria-hidden />
        {/* floating gold light */}
        {sparkles.map(([left, top, size, delay]) => (
          <span key={`${left}-${top}`} aria-hidden className="twinkle pointer-events-none absolute z-20 rounded-full bg-gold/70 blur-[1px]" style={{ left, top, width: size, height: size, "--d": delay } as React.CSSProperties} />
        ))}
        {/* orchid + travertine bench, bottom-left */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 hidden h-[34%] w-[34%] max-w-[26rem] lg:block"
          style={{ WebkitMaskImage: "linear-gradient(to right,#000 55%,transparent),linear-gradient(to top,#000 60%,transparent)", WebkitMaskComposite: "source-in", maskImage: "linear-gradient(to right,#000 55%,transparent),linear-gradient(to top,#000 60%,transparent)", maskComposite: "intersect" }}
          aria-hidden
        >
          <Image src={Hero.decorImage} alt="" fill sizes="26rem" className="sway object-cover object-bottom-left" />
        </div>

        <Container className="relative z-10 flex items-center py-12 sm:py-16 lg:min-h-[calc(100vw*0.56)] lg:max-h-[52rem] lg:min-h-[40rem] lg:py-20">
          <div className="lg:w-[42%]">
            <h1 className="text-6xl font-bold leading-[1.02] sm:text-7xl lg:text-7xl xl:text-8xl">
              {Hero.titleLines.map((line, i) => (
                <span key={line} style={{ "--d": `${i * 160}ms` } as React.CSSProperties} className="rise block">{line}</span>
              ))}
              <span style={{ "--d": "360ms" } as React.CSSProperties} className="rise block text-rose">{Hero.accent}</span>
            </h1>
            <p style={{ "--d": "560ms" } as React.CSSProperties} className="rise mt-7 max-w-md text-base leading-relaxed text-ink/80 sm:text-lg">
              {Hero.text}
            </p>
            <div style={{ "--d": "720ms" } as React.CSSProperties} className="rise mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={Hero.primary.href}>{Hero.primary.label}</Button>
              <Button href={Hero.secondary.href} variant="outline">{Hero.secondary.label}</Button>
            </div>
          </div>
        </Container>

        {/* scene: reeded glass, courtyard, couple and newborn */}
        <div
          className="fade-in relative aspect-[1300/1125] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[66%]"
          style={{ WebkitMaskImage: "linear-gradient(to right,transparent,#000 14%)", maskImage: "linear-gradient(to right,transparent,#000 14%)" }}
        >
          <Image src={Hero.image} alt={Hero.imageAlt} fill priority sizes="(min-width: 1024px) 66vw, 100vw" className="kenburns object-cover object-left" />
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative overflow-hidden bg-[#faf7f1]">
        <div
          data-reveal="left"
          className="relative aspect-[1070/1125] w-full lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[54%]"
          style={{ WebkitMaskImage: "linear-gradient(to right,#000 92%,transparent)", maskImage: "linear-gradient(to right,#000 92%,transparent)" }}
        >
          <Image src={About.image} alt={About.imageAlt} fill sizes="(min-width: 1024px) 54vw, 100vw" className="object-cover object-right" />
        </div>
        <Container className="relative flex min-h-[40rem] items-center py-14 sm:py-20 lg:min-h-[calc(100vw*0.5625)] lg:max-h-[52rem] lg:justify-end">
          <div data-reveal="right" className="lg:w-[42%]">
            <Eyebrow>{About.eyebrow}</Eyebrow>
            <h2 className="text-4xl font-bold leading-[1.1] sm:text-5xl xl:text-6xl">
              {About.title}
              <br />
              <span className="text-rose">{About.accent}</span>
            </h2>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-ink/85 sm:text-lg">
              {About.text}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {About.badges.map((badge) => (
                <span key={badge.label} className="inline-flex items-center gap-3 rounded-xl border border-rose/50 px-5 py-3.5 text-sm font-medium text-plum">
                  <svg viewBox="0 0 32 32" className="h-7 w-7 text-rose-deep" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={common.Icons.badges[badge.icon]} />
                  </svg>
                  {badge.label}
                </span>
              ))}
            </div>
            <div className="mt-8"><Button href={About.button.href}>{About.button.label} →</Button></div>
          </div>
        </Container>
      </section>

      {/* TREATMENTS */}
      <section className="bg-sand/60 py-14 sm:py-24">
        <Container>
          <SectionHeading center {...Treatments} />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-3 xl:grid-cols-5">
            {treatments.map((t, i) => (
              <PhotoCard index={i} key={t.slug} href={`/treatments/${t.slug}`} src={t.image} title={t.shortTitle} sub={t.tagline} />
            ))}
          </div>
        </Container>
      </section>

      {/* STATS */}
      <section className="py-12 sm:py-16">
        <Container>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-8 text-center sm:gap-8 lg:grid-cols-4">
            {Stats.items.map(({ value, label }, i) => (
              <div key={label} data-reveal="zoom" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <dt className="font-serif text-3xl font-bold text-rose sm:text-5xl"><CountUp value={value} /></dt>
                <dd className="mt-2 text-sm text-ink/70">{label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="overflow-hidden bg-[#faf7f1] py-16 sm:py-24">
        <Container>
          <SectionHeading center {...Process} />
          <div className="relative mt-12">
            {/* gold arc that links the four steps */}
            <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-12 hidden h-48 w-full text-gold/60 lg:block" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M0 120 C 100 -20, 200 -20, 300 100 S 500 220, 600 100 S 800 -20, 900 100 S 1100 220, 1200 80" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol className="relative grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {Process.steps.map((s, i) => (
                <li key={s.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className={`text-center ${i % 2 ? "lg:mt-12" : ""}`}>
                  <div className="lift mx-auto max-w-64 rounded-t-full rounded-b-2xl border border-gold/60 bg-[#faf7f1] p-1.5">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl">
                      <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-bold">
                    <span className="text-rose">0{i + 1}</span> - {s.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-60 text-sm leading-relaxed text-ink/75">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-12 text-center"><Button href={Process.button.href} variant="outline">{Process.button.label} →</Button></div>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="relative overflow-hidden bg-[#faf7f1] lg:grid lg:grid-cols-[47.5%_1fr]">
        <div className="bg-[#f4efe5] px-5 py-10 sm:px-10 sm:py-16 lg:flex lg:items-center lg:justify-center">
          <div data-reveal="arch" className="relative mx-auto aspect-[774/916] w-full max-w-xl overflow-hidden rounded-t-full">
            <Image src={Services.image} alt={Services.imageAlt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="kenburns object-cover" />
          </div>
        </div>

        {/* soft leaf shadow, top right */}
        <svg viewBox="0 0 200 200" className="sway pointer-events-none absolute -right-6 -top-8 h-72 w-72 text-ink/[0.07] blur-[3px]" fill="currentColor" aria-hidden>
          <path d="M196 8C150 40 105 85 70 160l5 3C112 92 155 50 199 14Z" />
          {[[160, 40, -75], [135, 62, -80], [112, 90, -85], [93, 120, -90], [170, 52, 15], [146, 80, 20], [124, 108, 25], [106, 138, 30]].map(([x, y, r]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="34" ry="8" transform={`rotate(${r} ${x} ${y}) translate(-30 0)`} />
          ))}
        </svg>

        <div className="relative flex flex-col justify-center px-5 py-14 sm:px-10 lg:px-16 lg:py-20">
          <div className="w-full max-w-3xl">
            <SectionHeading eyebrow={Services.eyebrow} title={Services.title} accent={Services.accent} />
            <ul className="mt-9">
              {Services.rows.map((row, i) => {
                const service = services.find((s) => s.slug === row.slug)!;
                const delay = { "--d": `${i * 140}ms` } as React.CSSProperties;
                return (
                  <li key={row.slug}>
                    <span aria-hidden className="grow-bar block h-px bg-gold/40" style={delay} />
                    <div data-reveal="right" style={delay}>
                      <Link href={`/services/${row.slug}`} className="group flex items-center gap-4 rounded-2xl py-5 transition-all duration-300 hover:bg-white hover:px-4 hover:shadow-lg hover:shadow-rose/10 sm:gap-7">
                        <span className="w-9 shrink-0 font-serif text-2xl font-bold text-rose transition group-hover:scale-110 sm:w-11 sm:text-3xl">0{i + 1}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-xl font-bold text-plum transition group-hover:text-rose-deep sm:text-3xl">{service.shortTitle}</span>
                          <span className="mt-1 block text-sm text-ink/80 sm:text-base">{row.text}</span>
                        </span>
                        <span aria-hidden className="hidden text-xl text-rose-deep opacity-0 transition duration-300 group-hover:translate-x-1 group-hover:opacity-100 sm:block">→</span>
                        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-1 ring-rose/20 transition duration-300 group-hover:ring-4 group-hover:ring-rose/50 sm:h-24 sm:w-24">
                          <Image src={row.image} alt="" fill sizes="6rem" className="object-cover transition duration-500 group-hover:scale-110" />
                        </span>
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="overflow-hidden bg-plum py-14 text-white sm:py-24 [&_h2]:!text-white [&_h2+p]:!text-white/70">
        <Container>
          <SectionHeading center {...Testimonials} />
          <Stories {...Testimonials} items={testimonials} star={common.Icons.star} ratingAria={common.Labels.ratingAria} />
        </Container>
      </section>

      {/* BLOG */}
      <section className="bg-[#faf7f1] pt-14 sm:pt-24">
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
