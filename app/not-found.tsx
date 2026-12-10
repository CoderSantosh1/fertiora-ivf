import Image from "next/image";
import { Button } from "@/components/ui";
import { common } from "@/data";

export default function NotFound() {
  const { code, title, image, button } = common.NotFound;
  return (
    <section className="relative isolate grid min-h-[34rem] place-items-center overflow-hidden px-5 text-center">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-cream/70" aria-hidden />
      <div>
        <p className="font-serif text-7xl text-rose">{code}</p>
        <h1 className="mt-4 text-3xl font-bold">{title}</h1>
        <div className="mt-8"><Button href={button.href}>{button.label}</Button></div>
      </div>
    </section>
  );
}
