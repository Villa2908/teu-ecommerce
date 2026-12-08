import { Product } from "@/lib/types";
import { ProductCard } from "@/components/ui/ProductCard";

type Props = {
  title?: string;
  products: Product[];
};

export function ProductGrid({ title, products }: Props) {
  return (
    <div className="mx-auto max-w-[1180px] px-7">
      {title && <h2 className="font-display font-extrabold text-[22px] text-ink mb-10">{title}</h2>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
