import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { CategoryShelf } from "@/components/sections/CategoryShelf";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { Newsletter } from "@/components/sections/Newsletter";
import { categories } from "@/data/brands";
import { getFeaturedProducts } from "@/data/products";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />

      {/* Cada categoría de data/brands.ts se renderiza aquí sola,
          con sus productos destacados debajo. Agregar una categoría
          nueva no requiere tocar esta página. */}
      {categories.map((category) => (
        <section key={category.slug} className="py-21 py-[84px]">
          <CategoryShelf category={category} />
          <div className="h-10" />
          <ProductGrid products={getFeaturedProducts(category.slug)} />
        </section>
      ))}

      <PromoBanner />
      <Newsletter />
    </main>
  );
}
