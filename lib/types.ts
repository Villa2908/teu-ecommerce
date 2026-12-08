export type CategoryGroup = {
  slug: string;          // usado en la URL: /productos/[slug]
  kicker: string;        // ej. "FRAGANCIAS"
  title: string;         // ej. "Perfumería Árabe Original"
  itemLabel: string;     // ej. "Casa de fragancias"
  brands: string[];      // ej. ["Lattafa", "Afnan", "Arnaf"]
};

export type Product = {
  id: string;
  categorySlug: string;  // enlaza con CategoryGroup.slug
  brand: string;
  name: string;
  price: number;
  oldPrice?: number;
  tag?: string;
};
