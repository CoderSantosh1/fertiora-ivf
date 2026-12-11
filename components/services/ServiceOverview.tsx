import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui";
import type { Detail, Heading } from "@/data/types";

export default function ServiceOverview({ item, heading }: { item: Detail; heading: Heading }) {
  return (
    <section className="bg-mist py-14 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="arch" className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-3xl">
          <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 40vw, 90vw" className="kenburns object-cover" />
        </div>
        <div>
          <SectionHeading {...heading} />
          <ol className="mt-8">
            {item.steps.map((s, i) => (
              <li key={s.title} data-reveal="right" style={{ "--d": `${i * 140}ms` } as React.CSSProperties} className="flex items-center gap-6 border-t border-gold/40 py-5">
                <span className="font-serif text-3xl font-bold text-rose">0{i + 1}</span>
                <h3 className="text-2xl font-bold">{s.title}</h3>
              </li>
            ))}
          </ol>
          <ul className="mt-6 flex flex-wrap gap-3">
            {item.highlights.map((h) => (
              <li key={h} data-reveal="zoom" className="rounded-full bg-rose-soft px-4 py-2 text-sm font-medium text-plum">{h}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
