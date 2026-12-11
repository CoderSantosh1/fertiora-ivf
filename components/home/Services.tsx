import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui";
import { pages, shared } from "@/data";

export default function Services() {
  const { Services: content } = pages.home;
  const { services } = shared;
  return (
    <section className="travertine py-14 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
        <div>
          <SectionHeading eyebrow={content.eyebrow} title={content.title} accent={content.accent} />
          <div data-reveal="zoom" className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl shadow-plum/15">
            <Image src={content.image} alt={content.imageAlt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover object-[center_45%]" />
          </div>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {content.rows.map((row, i) => {
            const service = services.find((s) => s.slug === row.slug)!;
            return (
              <li key={row.slug} data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <Link href={`/services/${row.slug}`} className="lift group flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm">
                  <span className="relative h-20 w-20 overflow-hidden rounded-2xl">
                    <Image src={row.image} alt="" fill sizes="5rem" className="object-cover transition duration-500 group-hover:scale-110" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{service.shortTitle}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed">{row.text}</p>
                  <span aria-hidden className="mt-4 text-lg font-bold text-rose-deep transition group-hover:translate-x-2">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
