import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";
import { common } from "@/data";
import type { PageBanner } from "@/data/types";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** The one hero used on every page: headline on a cream wall that melts into a large photo on the right. */
export default function PageHero({ eyebrow, title, accent, text, breadcrumbs, image, imageAlt = "", imagePosition }: PageBanner) {
  const size = title.length + (accent?.length ?? 0) > 44 ? "text-3xl sm:text-4xl xl:text-5xl" : "text-4xl sm:text-6xl xl:text-[4.5rem]";

  return (
    <section className="relative flex flex-col overflow-hidden bg-mist lg:block">
      <div className="fade-in relative aspect-[4/3] w-full overflow-hidden [mask-image:linear-gradient(to_top,transparent,#000_16%)] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%] lg:[mask-image:linear-gradient(to_right,transparent,#000_26%)]">
        <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 64vw, 100vw" className="object-cover" style={{ objectPosition: imagePosition ?? "70% 35%" }} />
      </div>

      <Container className="relative z-10 flex items-center pb-12 pt-4 lg:min-h-[max(34rem,min(48vw,46rem))] lg:py-16">
        <div className="lg:w-[52%]">
          {breadcrumbs && (
            <nav className="rise mb-6 text-sm text-ink/70" aria-label={common.Labels.breadcrumbAria}>
              <Link href="/" className="hover:text-rose-deep">{common.Labels.breadcrumbHome}</Link>
              {breadcrumbs.map((c) => (
                <span key={c.label}> / {c.href ? <Link href={c.href} className="hover:text-rose-deep">{c.label}</Link> : <span className="font-medium text-rose-deep">{c.label}</span>}</span>
              ))}
            </nav>
          )}
          <div className="rise" style={delay(100)}><Eyebrow>{eyebrow}</Eyebrow></div>
          <h1 style={delay(220)} className={`rise font-bold leading-[1.08] ${size}`}>
            {title} {accent && <span className="block text-rose">{accent}</span>}
          </h1>
          {text && <p style={delay(380)} className="rise mt-6 max-w-md text-base leading-relaxed sm:text-lg">{text}</p>}
        </div>
      </Container>
    </section>
  );
}
