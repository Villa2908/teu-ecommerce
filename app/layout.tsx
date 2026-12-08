import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";
import { TopStrip } from "@/components/layout/TopStrip";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-archivo"
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  title: "TEU Corporation | Perfumería Árabe & Relojería Original",
  description:
    "Perfumería árabe Lattafa, Afnan y Arnaf, y relojería original Casio, Fossil y Guess. Venta al detal y al mayor, con logística nacional e internacional propia."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${archivo.variable} ${manrope.variable} font-body bg-white text-ink`}>
        <TopStrip />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
