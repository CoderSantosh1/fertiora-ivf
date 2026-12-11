import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui";
import { pages } from "@/data";

// reception is the tall tile; the last photo shares its cell width with the tour card
const spans = ["col-span-2 sm:col-span-4 lg:col-span-2 lg:row-span-2", "col-span-2", "col-span-2", "col-span-2", "col-span-1"];
const delay = (i: number) => ({ "--d": `${i * 90}ms` }) as React.CSSProperties;

export default function Gallery({ heading = true }: { heading?: boolean }) {
  const { Gallery: gallery } = pages.home;
  return (
    <section className="bg-cream py-14 lg:py-[6.875rem]">
      <Container>
        {heading && (
          <div className="mb-10 lg:mb-14">
            <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} accent={gallery.accent} />
          </div>
        )}
        <div className="grid auto-rows-[14rem] grid-cols-2 gap-4 sm:grid-cols-4 lg:auto-rows-[18.625rem] lg:grid-cols-6 lg:gap-6">
          {gallery.items.map((item, i) => (
            <figure key={item.label} data-reveal="zoom" style={delay(i)} className={`group relative overflow-hidden rounded-[28px] ${spans[i] ?? "col-span-2"}`}>
              <Image src={item.image} alt={item.label} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-transparent to-plum/55" />
              <figcaption className="absolute bottom-3 left-3 right-3 flex w-fit items-center gap-2 rounded-full border border-white/35 bg-white/[0.18] py-1.5 pl-3 pr-3.5 text-xs font-semibold leading-[22px] text-white backdrop-blur-sm sm:bottom-5 sm:left-5 sm:text-sm">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                {item.label}
              </figcaption>
            </figure>
          ))}
          <div data-reveal="zoom" style={delay(gallery.items.length)} className="col-span-1">
            <Link href={gallery.tour.href} className="lift flex h-full flex-col justify-between rounded-[28px] bg-rose p-5 text-white lg:px-6 lg:py-[1.625rem]">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white">
                <Image src="/images/figma/play.svg" alt="" width={20} height={20} />
              </span>
              <span>
                <span className="block font-serif text-lg font-bold leading-snug sm:text-[22px] sm:leading-[30px]">{gallery.tour.title}</span>
                <span className="mt-2.5 block font-semibold text-white/90">{gallery.tour.label} →</span>
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
