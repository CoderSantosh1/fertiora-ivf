import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button, Container, CTA, PageHero, PhotoCard, SectionHeading } from "@/components/ui";
import { common, pages, shared } from "@/data";

const page = pages["treatment-detail"];
const { treatments } = shared;

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = treatments.find((t) => t.slug === slug);
  return { title: item?.title ?? page.Metadata.title };
}

export default async function Page({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const item = treatments.find((t) => t.slug === slug);
  if (!item) notFound();
  const others = treatments.filter((t) => t.slug !== slug);

  return (
    <>
      <PageHero image={page.bannerImage} eyebrow={page.eyebrow} title={item.title} text={item.tagline} breadcrumbs={[{ label: page.breadcrumb }, { label: item.title }]} />

      <section className="py-14 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="arch" className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl shadow-xl shadow-rose/10">
            <Image src={item.image} alt={item.title} fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          </div>
          <div data-reveal="right">
            <p className="text-base leading-relaxed text-ink/80 sm:text-lg">{item.intro}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {item.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-2xl bg-rose-soft/50 p-4 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose text-xs text-white">{common.Icons.check}</span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8"><Button href={page.button.href}>{page.button.label}</Button></div>
          </div>
        </Container>
      </section>

      <section className="travertine py-14 sm:py-24">
        <Container>
          <SectionHeading center {...page.steps} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {item.steps.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="glass-frame rounded-3xl p-6">
                <span className="font-serif text-4xl text-rose">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-14 sm:py-24">
        <Container>
          <SectionHeading {...page.more} />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {others.map((o, i) => (
              <PhotoCard index={i} key={o.slug} href={`/treatments/${o.slug}`} src={o.image} title={o.shortTitle} />
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
