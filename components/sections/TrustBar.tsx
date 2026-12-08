const items = [
  { title: "Autenticidad verificada", desc: "Producto 100% original" },
  { title: "Logística propia", desc: "Envíos nacionales e internacionales" },
  { title: "Pago protegido", desc: "Checkout seguro" },
  { title: "Trato directo", desc: "Atención por WhatsApp" }
];

export function TrustBar() {
  return (
    <section className="bg-white border-b border-line">
      <div className="mx-auto max-w-[1180px] flex flex-wrap px-7 py-7">
        {items.map((item, i) => (
          <div
            key={item.title}
            className={`flex-1 min-w-[45%] px-6 ${i < items.length - 1 ? "border-r border-line" : ""}`}
          >
            <strong className="block text-[14.5px] mb-1 text-ink">{item.title}</strong>
            {/* color "muted" en vez del gris plano anterior: contraste AA sobre blanco */}
            <span className="text-[13px] text-muted">{item.desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
