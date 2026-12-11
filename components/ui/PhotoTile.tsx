import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Photo tile with its words laid over the bottom of the picture. */
export function PhotoTile({ image, alt, href, className = "aspect-[4/5]", sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", children }: { image: string; alt: string; href?: string; className?: string; sizes?: string; children: ReactNode }) {
  const inner = (
    <>
      <Image src={image} alt={alt} fill sizes={sizes} className="object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/30 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">{children}</div>
    </>
  );
  const cls = `lift group relative block h-full overflow-hidden rounded-3xl bg-sand ${className}`;
  return href ? <Link href={href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>;
}
