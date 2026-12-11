import Stories from "@/components/home/Stories";
import { Container, SectionHeading } from "@/components/ui";
import { common, pages, shared } from "@/data";

export default function Testimonials() {
  const { testimonials } = shared;
  return (
    <section className="overflow-hidden bg-plum py-14 text-white sm:py-24 [&_h2]:!text-white [&_h2+p]:!text-white/70">
      <Container>
        <SectionHeading center {...pages.home.Testimonials} />
        <Stories {...pages.home.Testimonials} items={testimonials} star={common.Icons.star} ratingAria={common.Labels.ratingAria} />
      </Container>
    </section>
  );
}
