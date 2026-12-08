export function Newsletter() {
  return (
    <section className="bg-panel py-[70px]">
      <div className="mx-auto max-w-[1180px] px-7 flex justify-between items-center gap-7 flex-wrap">
        <div>
          <h3 className="font-display font-extrabold text-2xl text-ink">Entérate antes que nadie</h3>
          <p className="text-muted text-[14.5px] mt-2">Nuevas llegadas de fragancias y relojería, directo a tu correo.</p>
        </div>
        <form className="flex border-b-2 border-ink min-w-[320px]">
          <input
            type="email"
            required
            placeholder="Tu correo electrónico"
            className="flex-1 bg-transparent border-none outline-none py-3.5 px-1 text-[15px] text-ink"
          />
          <button type="submit" className="text-navy-700 font-extrabold text-[13.5px] tracking-wide">
            Suscribirme →
          </button>
        </form>
      </div>
    </section>
  );
}
