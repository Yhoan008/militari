export default function Newsletter() {
  return (
    <section className="py-20 bg-carbon-800 border-t border-carbon-700">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <p className="font-jetbrains text-xs tracking-[0.3em] text-amber-400 uppercase mb-3">/// Boletín</p>
        <h2 className="font-oswald text-4xl md:text-5xl uppercase text-white mb-4">
          Mantente en la mira
        </h2>
        <p className="font-jetbrains text-sm text-steel-300 mb-8 max-w-md mx-auto leading-relaxed">
          Recibe lanzamientos exclusivos, guías tácticas y ofertas de equipo antes que nadie.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
        >
          <input
            type="email"
            placeholder="tu@email.com"
            required
            className="flex-1 bg-carbon-900 border border-carbon-700 text-steel-200 text-sm font-jetbrains px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-steel-500 uppercase tracking-wider"
          />
          <button
            type="submit"
            className="font-oswald text-sm tracking-widest bg-amber-500 hover:bg-amber-600 text-black px-7 py-3 uppercase transition-colors shrink-0"
          >
            Suscribirse
          </button>
        </form>
      </div>
    </section>
  )
}
