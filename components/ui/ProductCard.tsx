import { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white px-6.5 px-[26px] py-7.5 py-[30px] flex flex-col gap-3.5">
      <div className="flex justify-between items-start">
        <span className="text-xs font-bold tracking-wide text-navy-700">{product.brand.toUpperCase()}</span>
        {product.tag && (
          <span className="text-[11px] font-bold bg-yellow text-ink px-2 py-0.5 rounded-full">{product.tag}</span>
        )}
      </div>
      <h4 className="font-display font-bold text-lg text-ink">{product.name}</h4>
      <div className="flex items-baseline gap-2 mt-auto">
        <span className="text-lg font-extrabold text-ink">${product.price}</span>
        {product.oldPrice && (
          <span className="text-sm text-muted line-through">${product.oldPrice}</span>
        )}
      </div>
    </div>
  );
}
