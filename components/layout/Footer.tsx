import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/brands";

export function Footer() {
  return (
    <footer className="bg-ink text-[#8E9BAA] pt-16 pb-7">
      <div className="mx-auto max-w-[1180px] px-7">
        <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 pb-10">
          <div>
            <Image src="/logo-teu.png" alt="TEU Corporation" width={140} height={38} className="h-9 w-auto mb-3.5" />
            <p className="text-[13.5px] leading-relaxed max-w-[260px] text-[#7F8C9B]">
              Logística integral nacional e internacional. Perfumería árabe y relojería de marca, siempre 100% originales.
            </p>
          </div>

          {/* Una columna por categoría: agregar una categoría en data/brands.ts
              agrega automáticamente su columna y sus marcas en el footer. */}
          {categories.map((cat) => (
            <div key={cat.slug}>
              <h5 className="text-[#D8E0E8] text-[13px] tracking-wide font-bold mb-4">{cat.itemLabel}</h5>
              {cat.brands.map((brand) => (
                <Link key={brand} href={`/productos/${cat.slug}`} className="block text-[13.5px] mb-2.5 hover:text-yellow">
                  {brand}
                </Link>
              ))}
            </div>
          ))}

          <div>
            <h5 className="text-[#D8E0E8] text-[13px] tracking-wide font-bold mb-4">Empresa</h5>
            <Link href="/mayoristas" className="block text-[13.5px] mb-2.5 hover:text-yellow">Venta al mayor</Link>
            <Link href="/logistica" className="block text-[13.5px] mb-2.5 hover:text-yellow">Logística integral</Link>
            <Link href="/pedido" className="block text-[13.5px] mb-2.5 hover:text-yellow">Rastrear pedido</Link>
          </div>
        </div>

        <div className="flex justify-between flex-wrap gap-2 pt-6 text-[12.5px] border-t border-[#1E2A38]">
          <span>© 2026 TEU Corporation S.A.C.</span>
          <span>teucorporation.com</span>
        </div>
      </div>
    </footer>
  );
}
