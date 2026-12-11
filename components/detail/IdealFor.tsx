import { Container } from "@/components/ui";

export default function IdealFor({ items, className }: { items: string[]; className: string }) {
  return (
    <section className={`${className} py-8`}>
      <Container>
        <ul className="flex flex-wrap justify-center gap-3">
          {items.map((x) => (
            <li key={x} data-reveal className="rounded-full border border-rose/40 bg-white px-5 py-2.5 text-sm font-medium text-plum">{x}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
