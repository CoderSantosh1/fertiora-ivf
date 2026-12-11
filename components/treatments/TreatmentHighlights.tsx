import Image from "next/image";
import { Container } from "@/components/ui";
import type { Detail } from "@/data/types";

export default function TreatmentHighlights({ item }: { item: Detail }) {
  return (
    <section className="bg-mist py-14 sm:py-20">
      <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        <div data-reveal="arch" className="relative min-h-80 overflow-hidden rounded-3xl sm:col-span-2 lg:row-span-2 lg:min-h-[30rem]">
          <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="kenburns object-cover" />
        </div>
        {item.highlights.map((h, i) => (
          <div key={h} data-reveal="zoom" style={{ "--d": `${i * 120}ms` } as React.CSSProperties} className={`lift flex min-h-36 flex-col justify-between rounded-3xl p-6 ${i % 3 === 0 ? "bg-plum text-white" : "bg-white text-plum shadow-sm"}`}>
            <span className="font-serif text-3xl text-rose">0{i + 1}</span>
            <p className="mt-4 font-serif text-lg font-semibold leading-snug">{h}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
