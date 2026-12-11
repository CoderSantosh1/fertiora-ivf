import { Eyebrow } from "./Eyebrow";

export function SectionHeading({ eyebrow, title, accent, text, center = false }: { eyebrow?: string; title: string; accent?: string; text?: string; center?: boolean }) {
  return (
    <div data-reveal="blur" className={center ? "mx-auto max-w-3xl text-center [&>p:first-child]:justify-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-bold leading-[1.2] sm:text-4xl lg:text-[3.125rem]">
        {title} {accent && <span className="text-rose">{accent}</span>}
      </h2>
      {text && <p className="mt-5 text-base leading-relaxed sm:text-lg">{text}</p>}
    </div>
  );
}
