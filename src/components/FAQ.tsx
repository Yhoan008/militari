const faqs = [
  {
    q: "¿Cuáles son los métodos de pago aceptados?",
    a: "Aceptamos tarjetas de crédito/débito (Visa, Mastercard, Amex), transferencia bancaria, depósito en efectivo y criptomonedas (BTC, ETH). Todos los pagos son procesados de forma segura.",
  },
  {
    q: "¿Hacen envíos internacionales?",
    a: "Sí. Realizamos envíos a toda América Latina, EE.UU. y Europa. Los tiempos de entrega varían según el destino: 3-7 días hábiles para nacional, 7-15 días para internacional. El costo se calcula al momento del checkout.",
  },
  {
    q: "¿Cuál es la política de devoluciones?",
    a: "Aceptamos devoluciones hasta 30 días después de recibido el producto. El artículo debe estar sin usar, en su empaque original y con todas las etiquetas. Los gastos de envío de retorno corren por cuenta del cliente, excepto en casos de defecto de fábrica.",
  },
  {
    q: "¿Cómo gestiono un cambio o garantía?",
    a: "Para cambios o reclamos de garantía, contáctanos a soporte@militari.com con tu número de pedido y una descripción del problema. Respondemos en un máximo de 24 horas hábiles. La garantía cubre defectos de fabricación por 6 meses.",
  },
  {
    q: "¿Los productos son originales o réplicas?",
    a: "Todos nuestros productos son originales y adquiridos directamente de fabricantes certificados. Trabajamos con marcas como Condor, 5.11 Tactical, NIJ-certificados y proveedores militares autorizados.",
  },
  {
    q: "¿Tienen tienda física o solo venta online?",
    a: "Actualmente operamos exclusivamente online para ofrecer los mejores precios. Sin embargo, pronto abriremos nuestro primer showroom en la Ciudad de México. Mantente atento a nuestro boletín para más detalles.",
  },
]

export default function FAQ() {
  return (
    <section className="py-24 bg-carbon-800 border-t border-carbon-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-jetbrains text-xs tracking-[0.3em] text-amber-400 uppercase mb-3">/// FAQ</p>
          <h2 className="font-oswald text-4xl md:text-5xl uppercase text-white">
            Preguntas frecuentes
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>

        <div className="max-w-4xl mx-auto divide-y divide-carbon-700">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group py-5 cursor-pointer open:cursor-default"
            >
              <summary className="flex items-center justify-between gap-4 font-oswald text-base uppercase tracking-wider text-steel-200 hover:text-amber-400 transition-colors list-none">
                {faq.q}
                <span className="shrink-0 w-4 h-4 flex items-center justify-center text-amber-400 group-open:rotate-45 transition-transform duration-200">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 font-jetbrains text-xs text-steel-400 leading-relaxed max-w-3xl">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
