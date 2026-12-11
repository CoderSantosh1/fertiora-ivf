import Image from "next/image";
import { Button, Container, Eyebrow } from "@/components/ui";
import { pages } from "@/data";

export default function Process() {
  const journey = pages.home.Process;
  const total = journey.steps.length;
  return (
    <section className="bg-sand py-16 lg:py-[6.875rem]">
      <Container className="grid gap-12 lg:grid-cols-[520fr_704fr] lg:items-start lg:gap-[4.5rem]">
        <div data-reveal="blur">
          <Eyebrow>{journey.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.2] sm:text-4xl lg:text-[3.125rem]">
            {journey.title} <span className="block text-rose">{journey.accent}</span>
          </h2>
          <p className="mt-6 text-base leading-[30px] sm:text-lg">{journey.text}</p>
          <div data-reveal="wipe" className="relative mt-6 flex h-72 items-end overflow-hidden rounded-[2rem] p-5 sm:h-[23.75rem]">
            <Image src={journey.image} alt={journey.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <p data-reveal="pop" style={{ "--d": "700ms" } as React.CSSProperties} className="relative flex items-center gap-3 rounded-full bg-white py-3 pl-3.5 pr-5 shadow-soft">
              <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose-soft font-semibold text-rose-deep">✓</span>
              <span className="text-sm leading-[22px]"><strong className="block text-base font-semibold leading-6 text-plum">{journey.chip.title}</strong>{journey.chip.text}</span>
            </p>
          </div>
          <div className="mt-6"><Button href={journey.button.href}>{journey.button.label} →</Button></div>
        </div>

        <ol>
          {journey.steps.map((s, i) => (
            <li key={s.title} data-reveal="right" style={{ "--d": `${i * 130}ms` } as React.CSSProperties} className="flex gap-3 sm:gap-7">
              <div className="flex flex-col items-center" aria-hidden>
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-semibold sm:h-14 sm:w-14 ${i ? "border-2 border-rose bg-white text-rose-deep" : "bg-rose text-white shadow-soft"}`}>0{i + 1}</span>
                {i < total - 1 && <span className="grow-line w-0.5 flex-1 bg-rose/45" style={{ "--d": `${i * 130 + 300}ms` } as React.CSSProperties} />}
              </div>
              <article className={`lift flex flex-1 flex-col gap-4 rounded-3xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:gap-[22px] ${i ? "" : "shadow-soft"} ${i < total - 1 ? "mb-5" : ""}`}>
                <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-2xl sm:h-[118px] sm:w-[150px]">
                  <Image src={s.image} alt={s.title} fill sizes="(min-width: 640px) 150px, 80vw" className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase leading-5 tracking-[0.08em] text-rose">Step {i + 1} of {total}</p>
                  <h3 className="mt-1.5 text-xl font-bold leading-[30px] sm:text-[22px]">{s.title}</h3>
                  <p className="mt-1.5 leading-[26px]">{s.text}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
