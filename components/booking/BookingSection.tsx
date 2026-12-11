import BookingForm from "@/components/forms/BookingForm";
import { Container } from "@/components/ui";
import { common, pages, shared } from "@/data";

export default function BookingSection() {
  const page = pages["book-consultation"];
  return (
    <section className="travertine py-12 sm:py-20">
      <Container className="max-w-3xl">
        <ol className="mb-8 grid gap-4 sm:grid-cols-3">
          {page.steps.map((s, i) => (
            <li key={s} data-reveal style={{ "--d": `${i * 130}ms` } as React.CSSProperties} className="flex items-center gap-4 border-t border-gold/40 pt-4">
              <span className="font-serif text-2xl font-bold text-rose">0{i + 1}</span>
              <span className="font-serif font-semibold text-plum">{s}</span>
            </li>
          ))}
        </ol>
        <div data-reveal><BookingForm {...page.Form} clinics={shared.locations.map((l) => l.city)} /></div>
        <p className="mt-6 text-center text-sm">{common.Icons.phone} <a href={common.Footer.phoneHref} className="font-semibold text-plum hover:text-rose-deep">{common.Footer.phone}</a></p>
      </Container>
    </section>
  );
}
