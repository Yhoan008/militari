const reviews = [
  {
    name: "Carlos M.",
    role: "Operador Táctico",
    text: "Calidad insuperable. El chaleco portaplacas llegó en 48h y supera cualquier estándar que haya visto.",
  },
  {
    name: "Andrea L.",
    role: "Guía de montaña",
    text: "Uso el equipo Militari en cada expedición. Resistente, ligero y diseñado para el terreno extremo.",
  },
  {
    name: "Roberto G.",
    role: "Coleccionista",
    text: "Los parches y accesorios son detallados y auténticos. Siempre encuentro piezas únicas aquí.",
  },
  {
    name: "Valeria S.",
    role: "Instructora de tiro",
    text: "Mi tienda de confianza para equipo táctico. El servicio al cliente es tan sólido como su gear.",
  },
]

export default function Reviews() {
  return (
    <section className="py-20 bg-carbon-900 border-y border-carbon-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="font-jetbrains text-xs tracking-[0.3em] text-amber-400 uppercase mb-3">/// Reseñas</p>
          <h2 className="font-oswald text-4xl md:text-5xl uppercase text-white">Clientes satisfechos</h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="border border-carbon-700 bg-carbon-800 p-6 flex flex-col hover:border-amber-500/50 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="font-jetbrains text-xs text-steel-300 leading-relaxed mb-5 flex-1">"{r.text}"</p>
              <div className="border-t border-carbon-700 pt-3">
                <p className="font-oswald text-sm uppercase text-white tracking-wider">{r.name}</p>
                <p className="font-jetbrains text-[10px] text-steel-500 tracking-wider uppercase">{r.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
