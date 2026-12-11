import Image from "next/image";
import { common } from "@/data";
import { Container } from "./Container";
import { Button } from "./Button";

export function CTA() {
  const cta = common.CtaBanner;
  return (
    <section className="bg-mist py-12 sm:py-20">
      <Container>
        <div data-reveal="zoom" className="grid overflow-hidden rounded-[2rem] bg-sand shadow-lg shadow-rose/10 md:grid-cols-[1.3fr_1fr]">
          <div className="px-6 py-12 sm:px-12 sm:py-16">
            <h2 className="max-w-xl text-3xl font-bold sm:text-4xl lg:text-5xl">
              {cta.title} <span className="text-rose">{cta.accent}</span>
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={cta.primary.href}>{cta.primary.label}</Button>
              <Button href={cta.secondary.href} variant="light">{cta.secondary.label}</Button>
            </div>
          </div>
          <div className="relative min-h-56">
            <Image src={cta.image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="kenburns object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}
