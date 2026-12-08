import { Product } from "@/lib/types";

// Ampliación horizontal: cada producto nuevo es una entrada más.
// Cuando conectes una base de datos o un CMS, esta función
// `getFeaturedProducts` es el único lugar que cambia (pasa de leer
// este arreglo a hacer un fetch), nada en los componentes se toca.
export const products: Product[] = [
  { id: "lattafa-khamrah", categorySlug: "perfumeria", brand: "Lattafa", name: "Khamrah EDP 100ml", price: 28, oldPrice: 35, tag: "-20%" },
  { id: "afnan-9pm", categorySlug: "perfumeria", brand: "Afnan", name: "9pm EDP 100ml", price: 24 },
  { id: "arnaf-oud", categorySlug: "perfumeria", brand: "Arnaf", name: "Oud Collection 80ml", price: 22, tag: "Nuevo" },
  { id: "casio-classic", categorySlug: "relojeria", brand: "Casio", name: "Reloj clásico acero", price: 55 },
  { id: "fossil-leather", categorySlug: "relojeria", brand: "Fossil", name: "Reloj cuero genuino", price: 89, tag: "Nuevo" },
  { id: "guess-chain", categorySlug: "relojeria", brand: "Guess", name: "Cadena acero dorado", price: 62 }
];

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(categorySlug: string, limit = 3): Product[] {
  return getProductsByCategory(categorySlug).slice(0, limit);
}
