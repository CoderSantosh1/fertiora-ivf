import Image from "next/image";
import { Button, Container, Eyebrow } from "@/components/ui";
import { pages } from "@/data";

export default function About() {
  const about = pages.home.About;
  return (
    <section className="py-16 lg:py-[6.875rem]">
      <Container className="grid items-center gap-12 lg:grid-cols-[600fr_616fr] lg:gap-20">
        <div className="relative aspect-[5/4] w-full">
          <div data-reveal="wipe" className="absolute left-0 top-0 h-[87.5%] w-[86%] overflow-hidden rounded-[2rem] lg:rounded-[36px]">
            <Image src={about.image} alt={about.imageAlt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          </div>
          <div data-reveal="pop" style={{ "--d": "500ms" } as React.CSSProperties} className="absolute left-[58%] top-[45.8%] w-[41.333%]">
            <div className="float rounded-[28px] bg-white p-1.5 shadow-soft sm:p-2">
            <div className="relative aspect-square overflow-hidden rounded-[22px]">
              <Image src={about.inset} alt="" fill sizes="(min-width: 1024px) 232px, 40vw" className="object-cover" />
            </div>
            </div>
          </div>
        </div>
        <div data-reveal="right">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.2] sm:text-4xl lg:text-[3.125rem]">
            {about.title} <span className="text-rose">{about.accent}</span>
          </h2>
          <p className="mt-6 text-base leading-[30px] sm:text-lg">{about.text}</p>
          <ul className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
            {about.badges.map((badge, i) => (
              <li key={badge.label} data-reveal="pop" style={{ "--d": `${300 + i * 180}ms` } as React.CSSProperties} className="flex items-center gap-3.5 font-semibold text-plum">
                <span aria-hidden className="grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-soft"><span className="h-3.5 w-3.5 rounded-full bg-rose" /></span>
                {badge.label}
              </li>
            ))}
          </ul>
          <div className="mt-7"><Button href={about.button.href}>{about.button.label} →</Button></div>
        </div>
      </Container>
    </section>
  );
}
