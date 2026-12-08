import Link from "next/link";
import { CategoryGroup } from "@/lib/types";

export function CategoryShelf({ category }: { category: CategoryGroup }) {
  return (
    <div className="mx-auto max-w-[1180px] px-7">
      <div className="flex justify-between items-end flex-wrap gap-3.5 mb-10">
        <div>
          <div className="text-[13.5px] font-bold tracking-wide text-navy-700 mb-2.5">{category.kicker}</div>
          <h2 className="font-display font-extrabold text-[30px] text-ink">{category.title}</h2>
        </div>
        <Link
          href={`/productos/${category.slug}`}
          className="text-[13.5px] font-semibold text-navy-700 border-b border-navy-700 pb-0.5"
        >
          Ver colección completa
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 border-t-2 border-ink">
        {category.brands.map((brand, i) => (
          <div
            key={brand}
            className={`flex flex-col gap-2.5 px-2 py-9 border-b border-line ${
              (i + 1) % 3 !== 0 ? "border-r border-line" : ""
            }`}
          >
            {/* color "muted" en vez del gris casi invisible anterior */}
            <span className="text-xs tracking-wide text-muted">{category.itemLabel}</span>
            <h4 className="font-display font-bold text-[22px] text-ink">{brand}</h4>
            <div className="w-7 h-[3px] bg-gold mt-1" />
          </div>
        ))}
      </div>
    </div>
  );
}
