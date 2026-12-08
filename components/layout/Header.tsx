import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/data/nav";

export function Header() {
  return (
    <header className="bg-ink border-b-2 border-gold">
      <div className="mx-auto max-w-[1180px] flex items-center justify-between gap-9 flex-wrap px-7 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo-teu.png" alt="TEU Corporation" width={160} height={46} className="h-11 w-auto" priority />
        </Link>

        <nav className="flex gap-7 text-sm text-[#AEBBC9]">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-yellow transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-[13px] text-[#AEBBC9]">
          <div className="flex items-center gap-2.5 bg-white/[.06] border border-white/[.14] rounded-sm px-4 py-2.5 min-w-[210px]">
            Buscar Lattafa, Casio…
          </div>
          <span>Cuenta</span>
          <span>Carrito (0)</span>
        </div>
      </div>
    </header>
  );
}
