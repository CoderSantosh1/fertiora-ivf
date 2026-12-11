import CountUp from "@/components/CountUp";
import { Container } from "@/components/ui";
import { pages } from "@/data";

export default function Stats() {
  return (
    <section className="bg-sand py-11">
      <Container>
        <dl className="grid grid-cols-2 gap-y-8 text-center lg:grid-cols-4 lg:divide-x lg:divide-rose/45">
          {pages.home.Stats.items.map(({ value, label }, i) => (
            <div key={label} data-reveal="zoom" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
              <dt className="font-serif text-4xl font-bold leading-[54px] text-rose sm:text-[46px]"><CountUp value={value} /></dt>
              <dd className="mt-1 leading-[26px]">{label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
