import Image from "next/image";
import Link from "next/link";
import { Button, Container, Eyebrow } from "./ui";
import { common } from "@/data";
import type { PageBanner } from "@/data/types";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** The one hero used on every page: headline beside a rounded photo, with optional floating figures. */
export default function PageHero({ eyebrow, title, accent, text, breadcrumbs, image, imageAlt = "", imagePosition, primary, secondary, hideButton, floats }: PageBanner) {
  const first = primary ?? common.Header.cta;
  const second = secondary ?? common.heroSecondary;
  const size = title.length + (accent?.length ?? 0) > 44 ? "text-3xl sm:text-4xl xl:text-5xl" : "text-4xl sm:text-5xl xl:text-6xl";

  return (
    <section className="travertine overflow-hidden">
      <Container className="grid items-center gap-10 py-10 sm:py-14 lg:min-h-[36rem] lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          {breadcrumbs && (
            <nav className="rise mb-5 text-sm text-ink/70" aria-label={common.Labels.breadcrumbAria}>
              <Link href="/" className="hover:text-rose-deep">{common.Labels.breadcrumbHome}</Link>
              {breadcrumbs.map((c) => (
                <span key={c.label}> / {c.href ? <Link href={c.href} className="hover:text-rose-deep">{c.label}</Link> : <span className="font-medium text-rose-deep">{c.label}</span>}</span>
              ))}
            </nav>
          )}
          <div className="rise" style={delay(100)}><Eyebrow>{eyebrow}</Eyebrow></div>
          <h1 style={delay(220)} className={`rise font-extrabold leading-[1.08] ${size}`}>
            {title} {accent && <span className="block text-rose">{accent}</span>}
          </h1>
          {text && <p style={delay(380)} className="rise mt-6 max-w-md text-base leading-relaxed text-ink/85 sm:text-lg">{text}</p>}
          {!hideButton && (
            <div style={delay(480)} className="rise mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={first.href}>{first.label}</Button>
              <Button href={second.href} variant="outline">{second.label} →</Button>
            </div>
          )}
        </div>
        <div className="fade-in relative">
          <div aria-hidden className="absolute -bottom-4 -right-4 hidden h-2/3 w-2/3 rounded-[2.5rem] bg-plum lg:block" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-plum/20">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 52vw, 100vw" className="kenburns object-cover" style={{ objectPosition: imagePosition }} />
          </div>
          {floats?.map((f, i) => (
            <div key={f.label} className={`float absolute hidden rounded-2xl bg-white px-5 py-3.5 shadow-xl shadow-plum/15 sm:block ${i ? "-right-3 top-6" : "-left-4 bottom-8"}`}>
              <p className="text-2xl font-extrabold text-rose-deep">{f.value}</p>
              <p className="text-xs font-medium text-plum">{f.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
