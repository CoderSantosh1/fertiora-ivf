import { Container, PhotoCard, SectionHeading } from "@/components/ui";
import type { Heading } from "@/data/types";

type Item = { slug: string; image: string; shortTitle: string };

export default function MoreLinks({ heading, base, items }: { heading: Heading; base: "/treatments" | "/services"; items: Item[] }) {
  return (
    <section className="bg-sand/60 py-14 sm:py-20">
      <Container>
        <SectionHeading center {...heading} />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {items.map((o, i) => (
            <PhotoCard index={i} key={o.slug} href={`${base}/${o.slug}`} src={o.image} title={o.shortTitle} />
          ))}
        </div>
      </Container>
    </section>
  );
}
