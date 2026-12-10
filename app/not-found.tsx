import { Button, Container } from "@/components/ui";
import { common } from "@/data";

export default function NotFound() {
  const { code, title, button } = common.NotFound;
  return (
    <Container className="py-32 text-center">
      <p className="font-serif text-7xl text-rose">{code}</p>
      <h1 className="mt-4 text-3xl font-bold">{title}</h1>
      <div className="mt-8"><Button href={button.href}>{button.label}</Button></div>
    </Container>
  );
}
