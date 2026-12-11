import Image from "next/image";
import { Container, SectionHeading, Button } from "@/components/ui";
import { pages } from "@/data";

export default function Process() {
  const { Process: steps } = pages.home;
  return (
    <section className="py-14 sm:py-24">
      <Container>
        <SectionHeading center {...steps} />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties}>
              <article className="lift h-full overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="inline-grid h-11 w-11 place-items-center rounded-xl bg-rose-soft font-bold text-rose-deep">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center"><Button href={steps.button.href} variant="outline">{steps.button.label} →</Button></div>
      </Container>
    </section>
  );
}
