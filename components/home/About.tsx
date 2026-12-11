import Image from "next/image";
import { Container, Eyebrow, Button } from "@/components/ui";
import { common, pages } from "@/data";

export default function About() {
  const { About: about } = pages.home;
  return (
    <section className="py-14 sm:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div data-reveal="left" className="relative pb-10 pr-6 sm:pr-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={about.image} alt={about.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 aspect-square w-2/5 overflow-hidden rounded-[2rem] border-8 border-white shadow-xl">
            <Image src={about.inset} alt="" fill sizes="18rem" className="object-cover" />
          </div>
        </div>
        <div data-reveal="right">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {about.title} <span className="text-rose">{about.accent}</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed sm:text-lg">{about.text}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {about.badges.map((badge) => (
              <div key={badge.label} className="lift flex items-center gap-4 rounded-2xl bg-mist p-5 font-semibold text-plum">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-rose-deep shadow-sm">
                  <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={common.Icons.badges[badge.icon]} />
                  </svg>
                </span>
                {badge.label}
              </div>
            ))}
          </div>
          <div className="mt-9"><Button href={about.button.href}>{about.button.label} →</Button></div>
        </div>
      </Container>
    </section>
  );
}
