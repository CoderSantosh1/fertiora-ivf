import { Container } from "@/components/ui";

export default function LegalText({ text, note }: { text: string[]; note: string }) {
  return (
    <section className="py-12 sm:py-20">
      <Container className="max-w-3xl">
        <div className="space-y-5 text-base leading-8 text-ink/85">
          {text.map((para) => <p key={para} data-reveal>{para}</p>)}
        </div>
        <p data-reveal="zoom" className="mt-10 rounded-2xl bg-rose-soft p-5 text-sm text-plum">{note}</p>
      </Container>
    </section>
  );
}
