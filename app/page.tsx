import PageHero from "@/components/layout/PageHero";
import { CTA } from "@/components/ui";
import Stats from "@/components/home/Stats";
import About from "@/components/home/About";
import Treatments from "@/components/home/Treatments";
import Gallery from "@/components/home/Gallery";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import LatestPosts from "@/components/home/LatestPosts";
import { pages } from "@/data";

export default function Home() {
  return (
    <>
      <PageHero {...pages.home.Hero} />
      <Stats />
      <About />
      <Treatments />
      <Gallery {...pages.home.Gallery} />
      <Services {...pages.home.Services} />
      <Testimonials />
      <LatestPosts />
      <CTA />
    </>
  );
}
