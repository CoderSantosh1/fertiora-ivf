import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";
import { common } from "@/data";
import type { PageBanner } from "@/data/types";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function PageHero({ eyebrow, title, accent, text, breadcrumbs, image, imageAlt = "", imagePosition, tall }: PageBanner) {
  const long = title.length + (accent?.length ?? 0) > 44;
  const size = long ? "text-3xl sm:text-4xl xl:text-5xl" : "text-4xl sm:text-6xl xl:text-[4.75rem]";

  return (
    <section className="relative bg-mist">
      <div className="fade-in relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="kenburns object-cover" style={{ objectPosition: imagePosition }} />
      </div>

      <Container className={`relative z-10 -mt-10 pb-6 lg:mt-0 lg:flex lg:items-center lg:py-14 xl:!px-12 ${tall ? "lg:min-h-[43.75rem]" : "lg:min-h-[32rem]"}`}>
        <div className={`rounded-[28px] bg-cream/[0.84] p-6 backdrop-blur-[9px] sm:px-10 sm:py-9 lg:w-fit lg:max-w-[40rem]`}>
          {breadcrumbs && (
            <nav className="rise mb-4 text-sm" aria-label={common.Labels.breadcrumbAria}>
              <Link href="/" className="hover:text-rose-deep">{common.Labels.breadcrumbHome}</Link>
              {breadcrumbs.map((c) => (
                <span key={c.label}> / {c.href ? <Link href={c.href} className="hover:text-rose-deep">{c.label}</Link> : <span className="font-medium text-rose-deep">{c.label}</span>}</span>
              ))}
            </nav>
          )}
          <div className="rise" style={delay(100)}><Eyebrow>{eyebrow}</Eyebrow></div>
          <h1 style={delay(220)} className={`rise font-bold leading-[1.1] ${size}`}>
            {title} {accent && <span className="block text-rose">{accent}</span>}
          </h1>
          {text && <p style={delay(380)} className="rise mt-5 text-base leading-[30px] sm:text-lg">{text}</p>}
        </div>
      </Container>
    </section>
  );
}
