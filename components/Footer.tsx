import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "./Logo";
import { common } from "@/data";
import type { FooterData } from "@/data/types";

const heading = "mb-5 font-serif text-xl font-semibold !text-rose";

export default function Footer({ logoText, description, phone, phoneHref, email, socials, columns, visit, bottomLinks, copyright }: FooterData) {
  return (
    <footer className="border-t border-rose/25 bg-[#faf7f1] text-ink/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* Brand */}
        <div data-reveal>
          <Link href="/" className="inline-flex items-center gap-3" aria-label={logoText}>
            <LogoMark className="h-16 w-12" />
            <span className="max-w-[8ch] font-serif text-3xl font-bold leading-[1.05] text-plum">{logoText}</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{description}</p>
          <ul className="mt-6 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-9 w-9 place-items-center rounded-full bg-rose-soft text-plum transition hover:-translate-y-1 hover:bg-rose hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" fillRule="evenodd" aria-hidden>
                    <path d={common.Icons.social[s.icon]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-1.5 text-sm">
            <p><a href={`mailto:${email}`} className="break-all transition hover:text-rose-deep">{email}</a></p>
            <p><a href={phoneHref} className="transition hover:text-rose-deep">{phone}</a></p>
          </div>
        </div>

        {/* Link columns */}
        {columns.map((col, i) => (
          <div key={col.title} data-reveal style={{ "--d": `${(i + 1) * 100}ms` } as React.CSSProperties}>
            <h3 className={heading}>{col.title}</h3>
            <ul className="list-disc space-y-3 pl-5 text-sm marker:text-ink/70">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition hover:text-rose-deep">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Visit us */}
        <div data-reveal style={{ "--d": "300ms" } as React.CSSProperties}>
          <h3 className={heading}>{visit.title}</h3>
          <div className="relative h-32 w-24 overflow-hidden rounded-t-full rounded-b-lg">
            <Image src={visit.image} alt={visit.imageAlt} fill sizes="6rem" className="object-cover" />
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            {visit.items.map((item) => (
              <div key={item.label}>
                <dt className="font-semibold text-plum">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-rose/25 py-6 text-center text-xs md:flex-row md:text-left">
          <p>
            {copyright.text}{" "}
            <a href={copyright.platformHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-rose-deep hover:underline">{copyright.platform}</a>
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-y-2">
            {bottomLinks.map((link, i) => (
              <li key={link.href} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-3 h-1 w-1 rounded-full bg-rose" />}
                <Link href={link.href} className="transition hover:text-rose-deep">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
