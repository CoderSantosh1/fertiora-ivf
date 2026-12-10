import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { common } from "@/data";
import type { Band as BandData, PageBanner as Banner } from "@/data/types";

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

export function PageHero({ eyebrow, title, accent, text, breadcrumbs, image, arch }: Banner) {
  return (
    <section className="travertine relative overflow-hidden">
      <Container className="relative z-10 flex items-center py-10 sm:py-14 lg:min-h-[34rem]">
        <div className="lg:w-[44%]">
          {breadcrumbs && (
            <nav className="rise mb-5 text-sm text-ink/70" aria-label={common.Labels.breadcrumbAria}>
              <Link href="/" className="hover:text-rose-deep">{common.Labels.breadcrumbHome}</Link>
              {breadcrumbs.map((c) => (
                <span key={c.label}> / {c.href ? <Link href={c.href} className="hover:text-rose-deep">{c.label}</Link> : <span className="font-medium text-rose-deep">{c.label}</span>}</span>
              ))}
            </nav>
          )}
          <div className="rise" style={{ "--d": "100ms" } as React.CSSProperties}><Eyebrow>{eyebrow}</Eyebrow></div>
          <h1 style={{ "--d": "220ms" } as React.CSSProperties} className="rise text-4xl font-bold leading-[1.06] sm:text-5xl xl:text-6xl">
            {title} {accent && <span className="block text-rose">{accent}</span>}
          </h1>
          {text && <p style={{ "--d": "380ms" } as React.CSSProperties} className="rise mt-5 max-w-md text-base text-ink/80 sm:text-lg">{text}</p>}
          <div style={{ "--d": "480ms" } as React.CSSProperties} className="rise mt-8"><Button href={common.Header.cta.href}>{common.Header.cta.label}</Button></div>
        </div>
      </Container>

      {/* scene photo with a gold-framed arch, same language as the home hero */}
      <div className="fade-in relative h-72 w-full sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
        <div className="absolute inset-0 overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent,#000_22%)]">
          <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="kenburns object-cover" />
        </div>
        {arch && (
          <div className="rise absolute bottom-0 right-[6%] w-[42%] max-w-72 rounded-t-full border border-gold/70 bg-cream/70 p-1.5 pb-0 shadow-2xl shadow-plum/20" style={{ "--d": "420ms" } as React.CSSProperties}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
              <Image src={arch} alt="" fill sizes="18rem" className="object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Wide photo banner with a short headline and one button. */
export function ImageBand({ image, title, accent, button }: BandData) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={image} alt="" fill sizes="100vw" className="kenburns -z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-plum/55" aria-hidden />
      <div data-reveal="zoom" className="mx-auto flex min-h-[22rem] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center sm:min-h-[28rem]">
        <h2 className="text-3xl font-bold !text-white sm:text-5xl">
          {title} <span className="text-rose">{accent}</span>
        </h2>
        <div className="mt-8"><Button href={button.href}>{button.label}</Button></div>
      </div>
    </section>
  );
}

/** Gold-framed arch photo with a numbered title underneath. */
export function ArchStep({ image, title, text, index }: { image: string; title: string; text?: string; index: number }) {
  return (
    <li data-reveal style={{ "--d": `${(index % 4) * 130}ms` } as React.CSSProperties} className="text-center">
      <div className="lift mx-auto max-w-64 rounded-t-full rounded-b-2xl border border-gold/60 bg-[#faf7f1] p-1.5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl">
          <Image src={image} alt={title} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
        </div>
      </div>
      <h3 className="mt-4 text-base font-bold sm:text-lg">
        <span className="text-rose">0{index + 1}</span> - {title}
      </h3>
      {text && <p className="mx-auto mt-1 max-w-60 text-sm text-ink/70">{text}</p>}
    </li>
  );
}

/** Photo tile with its words laid over the bottom of the picture. */
export function PhotoTile({ image, alt, href, className = "aspect-[4/5]", sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", children }: { image: string; alt: string; href?: string; className?: string; sizes?: string; children: ReactNode }) {
  const inner = (
    <>
      <Image src={image} alt={alt} fill sizes={sizes} className="object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/30 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">{children}</div>
    </>
  );
  const cls = `lift group relative block h-full overflow-hidden rounded-3xl bg-sand ${className}`;
  return href ? <Link href={href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>;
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
    <section className="bg-[#faf7f1] py-12 sm:py-20">
      <Container>
        <div data-reveal="zoom" className="relative isolate overflow-hidden rounded-3xl bg-[#fbf6ef] px-6 py-14 shadow-lg shadow-rose/10 ring-1 ring-rose/10 sm:px-12 sm:py-20">
          <Image src={cta.image} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="kenburns -z-20 object-cover object-right" />
          {/* cream fade keeps the dark headline readable over the orchid */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#fbf6ef] via-[#fbf6ef]/85 to-[#fbf6ef]/50 sm:via-[#fbf6ef]/70 sm:to-transparent" aria-hidden />
          <h2 className="max-w-xl text-3xl font-bold sm:text-4xl lg:text-5xl">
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
