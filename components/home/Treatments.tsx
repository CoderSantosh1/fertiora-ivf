import { Container, SectionHeading, PhotoTile } from "@/components/ui";
import { pages, shared } from "@/data";

export default function Treatments() {
  const { treatments } = shared;
  return (
    <section className="bg-mist py-14 sm:py-24">
      <Container>
        <SectionHeading center {...pages.home.Treatments} />
        <div className="mt-10 grid auto-rows-[14rem] gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {treatments.map((t, i) => (
            <div key={t.slug} data-reveal="zoom" style={{ "--d": `${i * 100}ms` } as React.CSSProperties} className={i ? "" : "sm:col-span-2 lg:row-span-2"}>
              <PhotoTile href={`/treatments/${t.slug}`} image={t.image} alt={t.title} className="h-full">
                <h3 className={`font-bold !text-white ${i ? "text-xl" : "text-3xl"}`}>{t.shortTitle} →</h3>
                <p className="mt-1 text-sm text-white/85">{t.tagline}</p>
              </PhotoTile>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
