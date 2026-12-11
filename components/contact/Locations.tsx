import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui";
import { common, pages, shared } from "@/data";

export default function Locations() {
  const page = pages.contact;
  return (
    <section id="locations" className="scroll-mt-24 bg-sand/60 py-14 sm:py-24">
      <Container>
        <SectionHeading center title={page.Locations.title} accent={page.Locations.accent} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {shared.locations.map((l, i) => (
            <article key={l.city} data-reveal style={{ "--d": `${i * 130}ms` } as React.CSSProperties} className="lift flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image src={l.image} alt={l.city} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                {l.flagship && <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-rose-deep">{page.Locations.flagshipLabel}</span>}
              </div>
              <div className="flex flex-1 flex-col items-start p-6">
                <h3 className="text-xl font-bold">{l.city}</h3>
                <p className="mt-3 text-sm">{common.Icons.address} {l.address}</p>
                <p className="mt-1 text-sm">{common.Icons.phone} <a href={`tel:${l.phone.replace(/[^+\d]/g, "")}`} className="hover:text-rose-deep">{l.phone}</a></p>
                <p className="mt-1 text-sm">{common.Icons.hours} {l.hours}</p>
                <a href={page.Locations.button.href + encodeURIComponent(l.address)} target="_blank" rel="noopener noreferrer" className="shine mt-5 inline-flex rounded-full border-2 border-rose-deep px-6 py-2.5 text-sm font-semibold text-rose-deep transition hover:bg-rose-deep hover:text-white">
                  {page.Locations.button.label} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
