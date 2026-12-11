import { Container, PhotoCard, SectionHeading } from "@/components/ui";
import type { CardsPage } from "@/data/types";

export default function CardGrid({ eyebrow, title, accent, items }: CardsPage["Cards"]) {
  return (
    <section className="bg-mist py-14 lg:py-[6.875rem]">
      <Container>
        <SectionHeading center eyebrow={eyebrow} title={title} accent={accent} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {items.map((c, i) => (
            <PhotoCard key={c.title} index={i} href={c.href} src={c.image} title={c.title} sub={c.text} ratio="aspect-[4/3]" />
          ))}
        </div>
      </Container>
    </section>
  );
}
