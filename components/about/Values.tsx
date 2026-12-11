import { Container, SectionHeading, PhotoTile } from "@/components/ui";
import { pages } from "@/data";

export default function Values() {
  const { Values: values } = pages.about;
  return (
    <section className="bg-sand/60 py-14 sm:py-24">
      <Container>
        <SectionHeading center title={values.title} accent={values.accent} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {values.items.map((v, i) => (
            <div key={v.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties}>
              <PhotoTile image={v.image} alt={v.title}>
                <h3 className="text-2xl font-bold !text-white">{v.title}</h3>
                <p className="mt-1 text-sm text-white/85">{v.text}</p>
              </PhotoTile>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
