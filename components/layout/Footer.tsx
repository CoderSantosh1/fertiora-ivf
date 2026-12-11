import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/layout/Logo";
import { common } from "@/data";
import type { FooterData } from "@/data/types";

const heading = "mb-5 font-serif text-2xl font-semibold";
const icons = {
  address: "M12 21s7-6.2 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21Zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  email: "M3 6h18v12H3V6Zm0 1 9 6 9-6",
  phone: "M6 3h3l2 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3Z",
};

export default function Footer({ logoText, description, phone, phoneHref, email, socials, columns, contact, image, imageAlt, bottomLinks, copyright }: FooterData) {
  const details = [
    { icon: icons.address, value: contact.address },
    { icon: icons.email, value: email, href: `mailto:${email}` },
    { icon: icons.phone, value: phone, href: phoneHref },
  ];

  return (
    <footer className="border-t border-rose/40 bg-mist text-ink/85">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-[1.9fr_1fr] lg:gap-20">
          <div>
            {/* brand */}
            <div data-reveal>
              <Link href="/" className="inline-flex items-center gap-3" aria-label={logoText}>
                <LogoMark className="h-14 w-11 shrink-0" />
                <span className="font-serif text-3xl font-bold text-plum sm:text-4xl">{logoText}</span>
              </Link>
              <p className="mt-5 max-w-xl leading-relaxed">{description}</p>
              <ul className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-rose text-white transition hover:-translate-y-1 hover:bg-rose-deep">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" fillRule="evenodd" aria-hidden>
                        <path d={common.Icons.social[s.icon]} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* links and contact */}
            <div className="mt-10 grid gap-10 border-t border-rose/30 pt-10 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1.3fr]">
              {columns.map((col, i) => (
                <div key={col.title} data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
                  <h3 className={heading}>{col.title}</h3>
                  <ul className="space-y-3.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="transition hover:text-rose-deep">{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
                <h3 className={heading}>{contact.title}</h3>
                <ul className="space-y-3.5">
                  {details.map((item) => (
                    <li key={item.value} className="flex items-start gap-3">
                      <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-rose" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d={item.icon} />
                      </svg>
                      {item.href ? <a href={item.href} className="break-all transition hover:text-rose-deep">{item.value}</a> : <span>{item.value}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* framed arch photo */}
          <div data-reveal="zoom" className="mx-auto w-full max-w-sm rounded-3xl border border-rose/50 p-3 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 33vw, 24rem" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-rose/30 py-6 text-center text-sm md:flex-row md:text-left">
          <p>
            {copyright.text}{" "}
            <a href={copyright.platformHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-rose-deep hover:underline">{copyright.platform}</a>
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-y-2">
            {bottomLinks.map((link, i) => (
              <li key={link.href} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-3">·</span>}
                <Link href={link.href} className="transition hover:text-rose-deep">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
