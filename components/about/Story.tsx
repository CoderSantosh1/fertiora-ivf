import Image from "next/image";
import CountUp from "@/components/CountUp";
import { Container, SectionHeading, Button } from "@/components/ui";
import { pages } from "@/data";

export default function Story() {
  const { Story: story } = pages.about;
  return (
    <section className="relative overflow-hidden bg-mist">
      <div data-reveal="left" className="relative aspect-[1070/1125] w-full lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[52%]">
        <Image src={story.image} alt={story.imageAlt} fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover object-[20%_center]" />
      </div>
      <Container className="relative flex items-center py-14 lg:min-h-[40rem] lg:justify-end">
        <div data-reveal="right" className="lg:w-[42%]">
          <SectionHeading title={story.title} accent={story.accent} text={story.text} />
          <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
            {story.stats.map(({ value, label }) => (
              <div key={label} className="rounded-3xl border border-gold/60 px-1 pb-4 pt-8">
                <dt className="font-serif text-2xl font-bold text-rose-deep sm:text-3xl"><CountUp value={value} /></dt>
                <dd className="text-xs uppercase tracking-wider text-ink/60">{label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8"><Button href={story.button.href}>{story.button.label} →</Button></div>
        </div>
      </Container>
    </section>
  );
}
