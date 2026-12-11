import Link from "next/link";
import type { ReactNode } from "react";

export function Button({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "light" }) {
  const styles = {
    primary: "bg-rose text-white shadow-lg shadow-rose/30 hover:bg-rose-deep",
    outline: "border border-rose bg-white/70 text-plum hover:bg-rose hover:text-white",
    light: "bg-white text-plum hover:bg-rose-soft",
  }[variant];
  return (
    <Link href={href} className={`shine inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition ${styles}`}>
      {children}
    </Link>
  );
}
