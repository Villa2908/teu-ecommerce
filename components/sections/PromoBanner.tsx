import { Button } from "@/components/ui/Button";

export function PromoBanner() {
  return (
    <section className="bg-ink text-white border-y-2 border-gold py-16 overflow-hidden relative">
      <div className="mx-auto max-w-[1180px] px-7">
        <div className="text-[13.5px] font-bold tracking-wide text-yellow mb-3">DISTRIBUIDORES Y REVENDEDORES</div>
        <h2 className="font-display font-extrabold text-2xl lg:text-[28px] max-w-[460px] text-white">
          Precios al mayor, respaldados por logística propia
        </h2>
        <p className="text-[#AEBBC9] max-w-[420px] text-[15.5px] leading-relaxed my-4">
          Compra por volumen de Lattafa, Afnan, Arnaf, Casio, Fossil y Guess — y deja que nuestra operación
          logística lleve el pedido donde lo necesites, dentro o fuera del país.
        </p>
        <Button href="/mayoristas" variant="gold">Solicitar lista mayorista</Button>
      </div>
    </section>
  );
}
