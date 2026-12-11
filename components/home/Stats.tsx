import CountUp from "@/components/CountUp";
import { Container } from "@/components/ui";
import { pages } from "@/data";

export default function Stats() {
  const { Stats: stats } = pages.home;
  return (
    <section className="bg-sand py-10">
      <Container>
        <dl className="grid grid-cols-2 gap-y-8 text-center lg:grid-cols-4 lg:divide-x lg:divide-rose/25">
          {stats.items.map(({ value, label }, i) => (
            <div key={label} data-reveal="zoom" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
              <dt className="font-serif text-3xl font-bold text-rose sm:text-5xl"><CountUp value={value} /></dt>
              <dd className="mt-2 text-sm text-ink/80">{label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
