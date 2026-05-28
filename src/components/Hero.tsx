import heroImg from "../assets/Captura desde 2026-05-27 12-02-43.png"

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon-900 via-carbon-900/80 to-transparent" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          <p className="font-jetbrains text-xs tracking-[0.3em] text-amber-400 uppercase mb-4">/// Equipamiento Táctico</p>
          <h1 className="font-oswald text-6xl md:text-7xl lg:text-8xl uppercase leading-none tracking-tight text-white mb-6">
            Loadout
            <br />
            <span className="text-amber-400">Destacado</span>
          </h1>
          <p className="font-jetbrains text-sm md:text-base text-steel-300 mb-8 max-w-lg leading-relaxed">
            Equipo táctico de primera línea. Cada componente de tu loadout
            está diseñado para soportar las condiciones más extremas.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="font-oswald text-sm tracking-widest bg-amber-500 hover:bg-amber-600 text-black px-8 py-3 uppercase transition-colors">
              Ver Loadout
            </button>
            <button className="font-oswald text-sm tracking-widest border border-steel-400 text-steel-200 hover:border-amber-400 hover:text-amber-400 px-8 py-3 uppercase transition-colors">
              Catálogo
            </button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-carbon-900 to-transparent" />
    </section>
  )
}
