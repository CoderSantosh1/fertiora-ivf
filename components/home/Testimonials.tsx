import Stories from "@/components/home/Stories";
import { Container } from "@/components/ui";
import { common, pages, shared } from "@/data";

export default function Testimonials() {
  return (
    <section className="bg-mist py-14 lg:py-24">
      <Container className="xl:!px-12">
        <Stories {...pages.home.Testimonials} items={shared.testimonials} ratingAria={common.Labels.ratingAria} />
      </Container>
    </section>
  );
}
