import Image from "next/image";
import ContactForm from "@/components/forms/ContactForm";
import { Container } from "@/components/ui";
import { common, pages } from "@/data";

export default function ContactSection() {
  const page = pages.contact;
  return (
    <section className="bg-mist py-14 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-stretch">
        <div data-reveal="left"><ContactForm {...page.Form} /></div>
        <aside data-reveal="right" className="relative min-h-80 overflow-hidden rounded-3xl">
          <Image src={page.image} alt={page.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-cream/95 p-5 text-sm">
            <p>{common.Icons.email} <a href={`mailto:${page.email}`} className="font-semibold text-plum hover:text-rose-deep">{page.email}</a></p>
            <p className="mt-2">{common.Icons.phone} <a href={common.Footer.phoneHref} className="font-semibold text-plum hover:text-rose-deep">{common.Footer.phone}</a></p>
          </div>
        </aside>
      </Container>
    </section>
  );
}
