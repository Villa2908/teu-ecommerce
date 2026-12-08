import { CategoryGroup } from "@/lib/types";

// Ampliación horizontal: para sumar una nueva línea de negocio
// (ej. "Calzado", "Logística"), agrega un objeto aquí.
// CategoryShelf y la ruta /productos/[category] lo renderizan solos,
// sin tocar ningún componente.
export const categories: CategoryGroup[] = [
  {
    slug: "perfumeria",
    kicker: "FRAGANCIAS",
    title: "Perfumería Árabe Original",
    itemLabel: "Casa de fragancias",
    brands: ["Lattafa", "Afnan", "Arnaf"]
  },
  {
    slug: "relojeria",
    kicker: "RELOJERÍA",
    title: "Relojería y Cadenas Originales",
    itemLabel: "Relojería",
    brands: ["Casio", "Fossil", "Guess"]
  }
];
