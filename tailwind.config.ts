import type { Config } from "tailwindcss";

// Todos los colores, tipografías y "breakpoints" de marca viven aquí.
// Cambiar un valor aquí actualiza todo el sitio: es el único lugar
// que debería tocarse si la marca TEU actualiza su paleta o tipografía.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#000814",      // negro-navy, fondo principal oscuro
        navy: {
          800: "#001D3D",
          700: "#003566"
        },
        gold: "#FFC300",
        yellow: "#FFD60A",
        panel: "#F3F6F9",
        line: "#D9E1E8",
        // Texto secundario con contraste AA real sobre blanco y panel,
        // en vez del gris plano que no se leía bien.
        muted: "#46576B",
        "muted-dark": "#AEBBC9"
      },
      fontFamily: {
        display: ["var(--font-archivo)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
