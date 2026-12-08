import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden text-white bg-gradient-to-br from-ink via-navy-800 to-navy-700">
      <div className="absolute -right-36 -top-28 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_35%_35%,var(--tw-gradient-stops))] from-yellow to-transparent opacity-[.18]" />

      <div className="relative z-10 mx-auto max-w-[1180px] grid grid-cols-1 lg:grid-cols-[1.15fr_.85fr] gap-10 items-center px-7 py-24 lg:py-[100px]">
        <div>
          <div className="text-[13.5px] text-yellow font-bold tracking-wide mb-4">
            PERFUMERÍA ÁRABE Y RELOJERÍA ORIGINAL
          </div>
          <h1 className="font-display font-extrabold text-[34px] lg:text-[52px] leading-tight max-w-[620px]">
            Autenticidad que se nota, logística en la que confías
          </h1>
          <p className="text-[17px] leading-relaxed text-[#AEBBC9] max-w-[460px] my-5">
            Traemos directo de origen las fragancias de Lattafa, Afnan y Arnaf, y relojería de Casio, Fossil
            y Guess — con la logística propia de TEU Corporation respaldando cada envío, nacional o internacional.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Button href="/productos/perfumeria" variant="gold">Ver catálogo</Button>
            <Button href="/mayoristas" variant="outline">Precios al mayor</Button>
          </div>
        </div>

        <div className="flex flex-col gap-4.5 gap-[18px]">
          <div className="bg-white/[.06] border border-white/[.16] border-l-[3px] border-l-gold rounded-sm px-7 py-6">
            <div className="text-xs text-yellow font-bold tracking-wide mb-2">COLECCIÓN DE FRAGANCIAS</div>
            <h3 className="font-display font-bold text-xl text-white">Lattafa · Afnan · Arnaf</h3>
          </div>
          <div className="bg-white/[.06] border border-white/[.16] border-l-[3px] border-l-gold rounded-sm px-7 py-6">
            <div className="text-xs text-yellow font-bold tracking-wide mb-2">RELOJERÍA DE MARCA</div>
            <h3 className="font-display font-bold text-xl text-white">Casio · Fossil · Guess</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
