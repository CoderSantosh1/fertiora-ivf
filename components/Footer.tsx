import Link from "next/link";
import Logo from "./Logo";
import type { FooterData } from "@/data/types";

export default function Footer({ logoText, description, phone, email, columns, bottomLinks, copyright }: FooterData) {
  return (
    <footer className="bg-plum text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2" data-reveal>
          <Logo text={logoText} light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{description}</p>
          <p className="mt-6 text-sm">
            <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-rose">{phone}</a>
            <br />
            <a href={`mailto:${email}`} className="hover:text-rose">{email}</a>
          </p>
        </div>
        {columns.map((col, i) => (
          <div key={col.title} data-reveal style={{ "--d": `${(i + 1) * 100}ms` } as React.CSSProperties}>
            <h3 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-rose">{col.title}</h3>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        {bottomLinks.map((l) => (
          <Link key={l.href} href={l.href} className="mr-4 hover:text-white">{l.label}</Link>
        ))}
        {copyright}
      </div>
    </footer>
  );
}
