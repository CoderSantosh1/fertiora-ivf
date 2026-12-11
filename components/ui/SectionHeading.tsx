import { Eyebrow } from "./Eyebrow";

export function SectionHeading({ eyebrow, title, accent, text, center = false }: { eyebrow?: string; title: string; accent?: string; text?: string; center?: boolean }) {
  return (
    <div data-reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {title} {accent && <span className="text-rose">{accent}</span>}
      </h2>
      {text && <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">{text}</p>}
    </div>
  );
}
