import { notFound } from "next/navigation";
import { CategoryShelf } from "@/components/sections/CategoryShelf";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { categories } from "@/data/brands";
import { getProductsByCategory } from "@/data/products";

type Props = { params: { category: string } };

// Next.js genera una página estática por cada categoría en data/brands.ts.
// Así, sumar una categoría nueva también crea su página de listado sola.
export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export default function CategoryPage({ params }: Props) {
  const category = categories.find((c) => c.slug === params.category);
  if (!category) return notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <main className="py-16">
      <CategoryShelf category={category} />
      <div className="h-10" />
      <ProductGrid title="Todos los productos" products={products} />
    </main>
  );
}
