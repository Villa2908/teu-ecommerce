import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  href: string;
  variant?: "gold" | "outline";
  children: ReactNode;
};

export function Button({ href, variant = "gold", children }: Props) {
  const base = "inline-flex items-center gap-2.5 px-7 py-[15px] text-[13.5px] tracking-wide rounded-sm font-bold";
  const styles =
    variant === "gold"
      ? "bg-gold text-ink"
      : "border border-white/35 text-white bg-transparent";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
