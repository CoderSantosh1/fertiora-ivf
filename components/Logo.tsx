import Link from "next/link";

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" fill="none" className={className} aria-hidden>
      <path d="M24 2C11 2 3 14 3 28c0 14 9 26 21 26s21-12 21-26C45 14 37 2 24 2Z" stroke="#146a66" strokeWidth="2" />
      <circle cx="24" cy="18" r="5" stroke="#146a66" strokeWidth="2" />
      <path d="M24 24v14M24 38c-8 0-13-4-14-12 8 0 13 4 14 12ZM24 38c8 0 13-4 14-12-8 0-13 4-14 12Z" stroke="#146a66" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ text, homeLabel, light = false }: { text: string; homeLabel?: string; light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={homeLabel ? `${text} ${homeLabel}` : text}>
      <LogoMark className="h-10 w-9" />
      <span className={`font-serif text-3xl ${light ? "text-white" : "text-plum"}`}>{text}</span>
    </Link>
  );
}
