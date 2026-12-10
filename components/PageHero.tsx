import Image from "next/image";
import Link from "next/link";
import { Button, Container, Eyebrow } from "./ui";
import { common } from "@/data";
import type { PageBanner } from "@/data/types";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Page banner. `variant` gives each page its own composition:
 * pill (photo in a half pill), full (photo edge to edge), arch (tall arch beside the title),
 * collage (three arches) and center (title above a wide photo).
 */
export default function PageHero({ eyebrow, title, accent, text, breadcrumbs, image, variant = "pill", gallery = [] }: PageBanner) {
  const light = variant === "full";
  const center = variant === "center";
  const link = light ? "hover:text-white" : "hover:text-rose-deep";

  const copy = (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-xl"}>
      {breadcrumbs && (
        <nav className={`rise mb-5 text-sm ${light ? "text-white/75" : "text-ink/70"}`} aria-label={common.Labels.breadcrumbAria}>
          <Link href="/" className={link}>{common.Labels.breadcrumbHome}</Link>
          {breadcrumbs.map((c) => (
            <span key={c.label}> / {c.href ? <Link href={c.href} className={link}>{c.label}</Link> : <span className={`font-medium ${light ? "text-white" : "text-rose-deep"}`}>{c.label}</span>}</span>
          ))}
        </nav>
      )}
      <div className={`rise ${center ? "flex justify-center" : ""} ${light ? "[&_p]:text-white" : ""}`} style={delay(100)}><Eyebrow>{eyebrow}</Eyebrow></div>
      <h1 style={delay(220)} className={`rise text-4xl font-bold leading-[1.06] sm:text-5xl xl:text-6xl ${light ? "!text-white" : ""}`}>
        {title} {accent && <span className={center ? "text-rose" : "block text-rose"}>{accent}</span>}
      </h1>
      {text && <p style={delay(380)} className={`rise mt-5 text-base sm:text-lg ${light ? "text-white/85" : "text-ink/80"}`}>{text}</p>}
      <div style={delay(480)} className="rise mt-8"><Button href={common.Header.cta.href}>{common.Header.cta.label}</Button></div>
    </div>
  );

  const photo = (src: string, sizes: string, className = "object-cover") => <Image src={src} alt="" fill priority sizes={sizes} className={className} />;

  if (variant === "full") {
    return (
      <section className="relative isolate flex min-h-[32rem] items-end overflow-hidden sm:min-h-[38rem]">
        <div className="absolute inset-0 -z-20">{photo(image, "100vw", "kenburns object-cover")}</div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-tr from-plum/90 via-plum/50 to-plum/5" />
        <Container className="w-full py-12 sm:py-16">{copy}</Container>
      </section>
    );
  }

  if (center) {
    return (
      <section className="travertine pt-10 sm:pt-14">
        <Container>
          {copy}
          <div className="fade-in relative mt-10 h-64 overflow-hidden rounded-t-[999px] sm:h-96 lg:h-[28rem]">
            {photo(image, "(min-width: 1280px) 1200px, 100vw", "kenburns object-cover")}
          </div>
        </Container>
      </section>
    );
  }

  if (variant === "arch") {
    return (
      <section className="travertine overflow-hidden">
        <Container className="grid items-end gap-10 pt-10 lg:grid-cols-2 lg:gap-16">
          <div className="fade-in order-last mx-auto w-full max-w-lg rounded-t-full border border-b-0 border-gold/60 p-3 pb-0 lg:order-first">
            <div className="relative aspect-[4/5] max-h-[34rem] w-full overflow-hidden rounded-t-full">{photo(image, "(min-width: 1024px) 40vw, 90vw", "kenburns object-cover")}</div>
          </div>
          <div className="self-center lg:py-16">{copy}</div>
        </Container>
      </section>
    );
  }

  if (variant === "collage") {
    const shapes = ["h-56 sm:h-80 lg:mb-10", "h-72 sm:h-[28rem]", "h-48 sm:h-72 lg:mb-24"];
    return (
      <section className="travertine overflow-hidden py-10 sm:py-14">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {copy}
          <div className="grid grid-cols-3 items-end gap-3 sm:gap-5">
            {[gallery[0], image, gallery[1]].map((src, i) => (
              <div key={i} className={`rise relative overflow-hidden rounded-t-full rounded-b-2xl shadow-xl shadow-plum/10 ${shapes[i]}`} style={delay(200 + i * 160)}>
                {src && photo(src, "(min-width: 1024px) 22vw, 33vw")}
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="travertine relative overflow-hidden">
      <Container className="relative z-10 flex items-center py-10 sm:py-14 lg:min-h-[34rem]">
        <div className="lg:w-[40%]">{copy}</div>
      </Container>
      <div className="fade-in relative mx-5 mb-8 h-72 sm:mx-8 sm:h-96 lg:absolute lg:inset-y-6 lg:right-0 lg:m-0 lg:h-auto lg:w-[55%]">
        <div aria-hidden className="absolute -inset-y-3 -left-3 right-0 hidden rounded-l-full border border-r-0 border-gold/60 lg:block" />
        <div className="relative h-full overflow-hidden rounded-t-[10rem] rounded-b-3xl shadow-xl shadow-plum/10 lg:rounded-l-full lg:rounded-r-none">
          {photo(image, "(min-width: 1024px) 55vw, 100vw", "kenburns object-cover")}
        </div>
      </div>
    </section>
  );
}
