import Image from "next/image";
import Link from "next/link";

/** Arch-topped photo card with the title laid over the bottom. */
export function PhotoCard({ href, src, title, sub, ratio = "aspect-[4/5]", index = 0 }: { href?: string; src: string; title: string; sub?: string; ratio?: string; index?: number }) {
  const inner = (
    <>
      <Image src={src} alt={title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-plum/75 via-plum/10 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
        <h3 className="break-words font-serif text-base font-bold leading-snug !text-white sm:text-xl xl:text-2xl">{title}</h3>
        {sub && <p className="mt-1 hidden text-sm text-white/80 sm:block">{sub}</p>}
      </div>
    </>
  );
  const cls = `lift group relative block ${ratio} overflow-hidden rounded-3xl bg-sand shadow-lg shadow-rose/10`;
  // wrapper carries the scroll reveal so it never fights the card's hover lift
  return (
    <div data-reveal style={{ "--d": `${(index % 5) * 110}ms` } as React.CSSProperties}>
      {href ? <Link href={href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>}
    </div>
  );
}
