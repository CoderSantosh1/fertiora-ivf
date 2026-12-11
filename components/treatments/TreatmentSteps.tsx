import { Container, SectionHeading } from "@/components/ui";
import type { Detail, Heading } from "@/data/types";

export default function TreatmentSteps({ item, heading }: { item: Detail; heading: Heading }) {
  return (
    <section className="bg-mist py-14 sm:py-20">
      <Container>
        <SectionHeading center {...heading} />
        <ol className="relative mt-10 flex flex-col gap-8 sm:flex-row sm:justify-between">
          <span aria-hidden className="absolute inset-x-[10%] top-8 hidden h-px bg-gold/50 sm:block" />
          {item.steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="relative flex-1 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/60 bg-mist font-serif text-xl text-rose">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
