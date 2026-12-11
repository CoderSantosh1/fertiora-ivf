import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui";
import { pages, shared } from "@/data";

export default function Treatments() {
  return (
    <section className="bg-mist py-16 lg:pb-[6.875rem] lg:pt-[6.25rem]">
      <Container>
        <SectionHeading center {...pages.home.Treatments} />
        <div className="mt-10 grid auto-rows-[15.25rem] gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-[598fr_333fr_333fr]">
          {shared.treatments.map((t, i) => (
            <div key={t.slug} data-reveal="zoom" style={{ "--d": `${i * 100}ms` } as React.CSSProperties} className={i ? "" : "sm:col-span-2 lg:col-span-1 lg:row-span-2"}>
              <Link href={`/treatments/${t.slug}`} className="lift group relative flex h-full flex-col justify-end gap-1.5 overflow-hidden rounded-[28px] p-6">
                <Image src={t.image} alt={t.title} fill sizes={i ? "(min-width: 1024px) 25vw, 50vw" : "(min-width: 1024px) 45vw, 100vw"} className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-plum/80" aria-hidden />
                <h3 className="relative text-[22px] font-bold leading-[30px] !text-white">{t.shortTitle} →</h3>
                <p className="relative text-sm leading-[22px] text-white">{t.tagline}</p>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
