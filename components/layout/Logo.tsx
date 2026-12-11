import Image from "next/image";
import Link from "next/link";

export default function Logo({ text, tagline, homeLabel }: { text: string; tagline: string; homeLabel?: string }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label={homeLabel ? `${text} ${homeLabel}` : text}>
      <Image src="/images/figma/logo-mark.svg" alt="" width={52} height={52} className="h-11 w-11 shrink-0 xl:h-[52px] xl:w-[52px]" />
      <span className="flex flex-col whitespace-nowrap">
        <span className="font-serif text-2xl font-bold leading-8 text-plum xl:text-[28px]">{text}</span>
        <span className="text-[10px] font-semibold uppercase leading-[14px] tracking-[0.18em] text-rose-deep">{tagline}</span>
      </span>
    </Link>
  );
}
