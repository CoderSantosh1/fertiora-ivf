import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { common } from "@/data";
import type { PageBanner as Banner } from "@/data/types";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-rose-deep">
      {children}
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14ZM5 19l8-8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </p>
  );
}

export function SectionHeading({ eyebrow, title, accent, text, center = false }: { eyebrow?: string; title: string; accent?: string; text?: string; center?: boolean }) {
  return (
    <div data-reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (center ? <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-rose-deep">{eyebrow}</p> : <Eyebrow>{eyebrow}</Eyebrow>)}
      <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {title} {accent && <span className="text-rose">{accent}</span>}
      </h2>
      {text && <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">{text}</p>}
    </div>
  );
}

export function Button({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "light" }) {
  const styles = {
    primary: "bg-rose text-white shadow-lg shadow-rose/30 hover:bg-rose-deep",
    outline: "border border-rose/60 text-plum hover:bg-rose-soft",
    light: "bg-white text-plum hover:bg-rose-soft",
  }[variant];
  return (
    <Link href={href} className={`shine inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition ${styles}`}>
      {children}
    </Link>
  );
}

export function PageHero({ eyebrow, title, accent, text, breadcrumbs, image }: Banner) {
  return (
    <section className="relative isolate overflow-hidden bg-sand">
      <Image src={image} alt="" fill priority sizes="100vw" className="kenburns -z-20 object-cover object-right" />
      {/* cream fade so the headline always reads on top of the photo */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cream via-cream/85 to-cream/10 sm:via-cream/60 lg:via-cream/40" aria-hidden />
      <Container className="relative flex min-h-[19rem] flex-col justify-center py-14 sm:min-h-[22rem] lg:min-h-[26rem] lg:py-20">
        {breadcrumbs && (
          <nav className="rise mb-5 text-sm text-ink/70" aria-label={common.Labels.breadcrumbAria}>
            <Link href="/" className="hover:text-rose-deep">{common.Labels.breadcrumbHome}</Link>
            {breadcrumbs.map((c) => (
              <span key={c.label}> / {c.href ? <Link href={c.href} className="hover:text-rose-deep">{c.label}</Link> : <span className="font-medium text-rose-deep">{c.label}</span>}</span>
            ))}
          </nav>
        )}
        <div className="rise" style={{ "--d": "100ms" } as React.CSSProperties}><Eyebrow>{eyebrow}</Eyebrow></div>
        <h1 style={{ "--d": "220ms" } as React.CSSProperties} className="rise max-w-xl text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
          {title} {accent && <span className="text-rose">{accent}</span>}
        </h1>
        {text && <p style={{ "--d": "380ms" } as React.CSSProperties} className="rise mt-5 max-w-md text-base leading-relaxed text-ink/80 sm:text-lg">{text}</p>}
      </Container>
    </section>
  );
}

/** Arch-topped photo card with the title laid over the bottom. */
export function PhotoCard({ href, src, title, sub, ratio = "aspect-[4/5]", index = 0 }: { href?: string; src: string; title: string; sub?: string; ratio?: string; index?: number }) {
  const inner = (
    <>
      <Image src={src} alt={title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-plum/75 via-plum/10 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
        <h3 className="break-words font-serif text-base font-bold leading-snug !text-white sm:text-xl xl:text-2xl">{title}</h3>
        {sub && <p className="mt-1 hidden text-sm text-white/80 sm:block">{sub}</p>}
      </div>
    </>
  );
  const cls = `lift group relative block ${ratio} overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand shadow-lg shadow-rose/10`;
  // wrapper carries the scroll reveal so it never fights the card's hover lift
  return (
    <div data-reveal style={{ "--d": `${(index % 5) * 110}ms` } as React.CSSProperties}>
      {href ? <Link href={href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>}
    </div>
  );
}

export function CTA() {
  const cta = common.CtaBanner;
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div data-reveal="zoom" className="relative isolate overflow-hidden rounded-[2rem] bg-plum px-6 py-16 sm:px-12 sm:py-24 lg:px-20">
          <Image src={cta.image} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="kenburns -z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-plum/90 via-plum/65 to-plum/10" aria-hidden />
          <h2 className="max-w-xl text-3xl font-bold !text-white sm:text-4xl lg:text-5xl">
            {cta.title} <span className="text-rose">{cta.accent}</span>
          </h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={cta.primary.href}>{cta.primary.label}</Button>
            <Button href={cta.secondary.href} variant="light">{cta.secondary.label}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Rating({ value }: { value: number }) {
  return (
    <div className="text-gold" role="img" aria-label={`${value} ${common.Labels.ratingAria}`}>
      {common.Icons.star.repeat(value)}
    </div>
  );
}
