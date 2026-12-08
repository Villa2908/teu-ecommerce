# TEU Corporation — Sitio Web (Next.js)

Proyecto Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura

```
app/                      → rutas (cada carpeta = una URL)
  layout.tsx              → estructura común: TopStrip + Header + Footer
  page.tsx                → home
  productos/[category]/   → página de listado, una ruta sirve a TODAS las categorías

components/
  layout/                 → Header, Footer, TopStrip (una sola vez, se usan en todo el sitio)
  sections/               → bloques grandes de una página (Hero, CategoryShelf, ProductGrid...)
  ui/                      → piezas pequeñas reutilizables (Button, ProductCard)

data/                     → todo el contenido real del negocio
  brands.ts               → categorías y marcas (Lattafa, Casio, etc.)
  products.ts             → catálogo de productos
  nav.ts                  → enlaces del header

lib/types.ts              → tipos compartidos (Product, CategoryGroup)

tailwind.config.ts        → paleta de marca TEU (ink, navy, gold, yellow) y tipografías
```

## Por qué está organizado así (ampliación horizontal y vertical)

**Horizontal — agregar más líneas de negocio o productos sin tocar código de UI:**
- Nueva categoría (ej. "Calzado", "Maletas"): agrega un objeto en `data/brands.ts`.
  Aparece sola en el home y genera su propia página `/productos/calzado`.
- Nuevo producto: agrega un objeto en `data/products.ts` con su `categorySlug`.
- Cuando conectes una base de datos o un CMS (Shopify, Sanity, etc.), solo
  reemplazas las funciones de `data/products.ts` (`getProductsByCategory`,
  `getFeaturedProducts`) por una consulta real — los componentes no cambian.

**Vertical — agregar más páginas o profundidad sin duplicar diseño:**
- Toda página nueva reutiliza `Header`/`Footer` automáticamente por el `layout.tsx` raíz.
- Las secciones (`Hero`, `ProductGrid`, `PromoBanner`...) son componentes independientes:
  una página de categoría, una ficha de producto o una página de "Logística" arma su
  contenido combinando estos mismos bloques, no copiando HTML.
- Ejemplo: para una ficha de producto individual, crea `app/productos/[category]/[id]/page.tsx`.

## Próximos pasos sugeridos
- Reemplazar imágenes de producto (ahora no hay) por fotos reales en `/public` o un CDN.
- Agregar carrito/checkout (puede vivir en `components/cart/` + un `context` en `app/providers.tsx`).
- Conectar pasarela de pago y formulario de mayoristas.
