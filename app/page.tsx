import Image from "next/image";
import Link from "next/link";
import { Button, Container, CTA, Eyebrow, PhotoCard, Rating, SectionHeading } from "@/components/ui";
import { common, pages, shared } from "@/data";

const sparkles = [
  ["46%", "62%", 8, "0ms"], ["62%", "18%", 5, "900ms"], ["88%", "24%", 10, "1600ms"],
  ["94%", "58%", 6, "2400ms"], ["72%", "80%", 7, "500ms"], ["28%", "14%", 5, "2000ms"],
] as const;

export default function Home() {
  const { Hero, About, Treatments, Stats, Process, Services, Testimonials, Blog } = pages.home;
  const { treatments, services, testimonials, posts, processSteps } = shared;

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
            <div className="mt-8"><Button href={About.button.href} variant="outline">{About.button.label}</Button></div>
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
                <dt data-count className="font-serif text-3xl font-bold text-rose sm:text-5xl">{value}</dt>
                <dd className="mt-2 text-sm text-ink/70">{label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="relative isolate overflow-hidden py-16 sm:py-24">
        <Image src={Process.image} alt="" fill sizes="100vw" className="kenburns -z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-cream/55" aria-hidden />
        <Container>
          <SectionHeading eyebrow={Process.eyebrow} title={Process.title} accent={Process.accent} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.slice(0, Process.limit).map((s, i) => (
              <li key={s.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="glass-frame rounded-3xl p-6">
                <span className="font-serif text-4xl text-rose">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              </li>
            ))}
          </ol>
          <div className="mt-10"><Button href={Process.button.href}>{Process.button.label}</Button></div>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="py-14 sm:py-24">
        <Container>
          <SectionHeading {...Services} />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {services.map((s, i) => (
              <PhotoCard index={i} key={s.slug} href={`/services/${s.slug}`} src={s.image} title={s.shortTitle} />
            ))}
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-sand/60 py-14 sm:py-24">
        <Container>
          <SectionHeading center {...Testimonials} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.slice(0, Testimonials.limit).map((t, i) => (
              <figure key={t.name} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="overflow-hidden rounded-3xl bg-white shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image src={t.image} alt={t.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <Rating value={t.rating} />
                  <blockquote className="mt-3 text-sm leading-relaxed text-ink/85">“{t.text}”</blockquote>
                  <figcaption className="mt-4 text-sm"><strong className="text-plum">{t.name}</strong> · {t.treatment}</figcaption>
                </div>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* BLOG */}
      <section className="py-14 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={Blog.eyebrow} title={Blog.title} accent={Blog.accent} />
            <Button href={Blog.button.href} variant="outline">{Blog.button.label}</Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.slice(0, Blog.limit).map((p, i) => (
              <Link key={p.slug} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} href={`/blog/${p.slug}`} className="group">
                <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-rose-deep">{p.category}</p>
                <h3 className="mt-1 text-xl font-bold transition group-hover:text-rose-deep">{p.title}</h3>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
