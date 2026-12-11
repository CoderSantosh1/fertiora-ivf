import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/layout/Logo";
import { Container } from "@/components/ui";
import { common } from "@/data";
import type { FooterData } from "@/data/types";

const heading = "font-serif text-[22px] font-bold leading-[30px]";

export default function Footer({ logoText, description, phone, phoneHref, email, socials, columns, contact, image, imageAlt, bottomLinks, copyright }: FooterData) {
  return (
    <footer className="border-t border-line bg-mist">
      <Container className="pb-10 pt-14 lg:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[300px_1fr_1fr_1fr] lg:gap-x-10 xl:grid-cols-[300px_1fr_1fr_1fr_240px]">
          <div data-reveal>
            <Logo text={logoText} tagline={common.Header.tagline} />
            <p className="mt-5 max-w-[300px] leading-[26px]">{description}</p>
            <ul className="mt-5 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-rose transition hover:-translate-y-1 hover:bg-rose-deep">
                    <Image src={`/images/figma/${s.icon}.svg`} alt="" width={20} height={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col, i) => (
            <div key={col.title} data-reveal style={{ "--d": `${(i + 1) * 120}ms` } as React.CSSProperties}>
              <h3 className={heading}>{col.title}</h3>
              <ul className="mt-3.5 space-y-3.5 text-sm leading-[22px]">
                {col.links.map((link) => (
                  <li key={link.label}><Link href={link.href} className="transition hover:text-rose-deep">{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}

          <div data-reveal style={{ "--d": "360ms" } as React.CSSProperties}>
            <h3 className={heading}>{contact.title}</h3>
            <ul className="mt-3.5 space-y-3.5 text-sm leading-[22px]">
              <li>{contact.address}</li>
              <li><a href={`mailto:${email}`} className="hover:text-rose-deep">{email}</a></li>
              <li><a href={phoneHref} className="hover:text-rose-deep">{phone}</a></li>
            </ul>
          </div>

          <div data-reveal="zoom" style={{ "--d": "480ms" } as React.CSSProperties} className="h-fit w-fit rounded-[28px] border-2 border-rose p-2">
            <div className="relative h-60 w-[220px] overflow-hidden rounded-[22px]">
              <Image src={image} alt={imageAlt} fill sizes="220px" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm leading-[22px] md:flex-row md:justify-between">
          <p>
            {copyright.text}{" "}
            <a href={copyright.platformHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-rose-deep hover:underline">{copyright.platform}</a>
          </p>
          <ul className="flex flex-wrap gap-y-2">
            {bottomLinks.map((link, i) => (
              <li key={link.href} className="flex">
                {i > 0 && <span aria-hidden className="mx-2">·</span>}
                <Link href={link.href} className="transition hover:text-rose-deep">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
