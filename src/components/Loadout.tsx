import heroImg from "../assets/Captura desde 2026-05-27 12-02-43.png"

const items = [
  "Chaleco portaplacas — NIJ Level IV",
  "Casco ACH — Ballístico",
  "Sistema MOLLE — Modular",
  "Radio Táctil — Dual Band",
  "IFAK — Kit médico de combate",
]

export default function Loadout() {
  return (
    <section id="loadout" className="py-24 bg-carbon-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src={heroImg} alt="Loadout destacado" className="w-full object-cover border border-carbon-700" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-amber-500/30 -z-10" />
          </div>
          <div>
            <p className="font-jetbrains text-xs tracking-[0.3em] text-amber-400 uppercase mb-4">/// Loadout del mes</p>
            <h2 className="font-oswald text-4xl md:text-5xl uppercase text-white mb-6">
              Equipo
              <br />
              <span className="text-amber-400">Táctico Completo</span>
            </h2>
            <p className="font-jetbrains text-sm text-steel-300 leading-relaxed mb-6">
              Chaleco portaplacas, casco ballistico, sistema de hidratación,
              radio táctil, y kit médico. Todo lo necesario para misiones
              de corta y larga duración.
            </p>
            <ul className="space-y-3 mb-8">
              {items.map((item) => (
                <li key={item} className="flex items-center gap-3 font-jetbrains text-sm text-steel-300">
                  <span className="w-1.5 h-1.5 bg-amber-500 rotate-45 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="font-oswald text-sm tracking-widest bg-amber-500 hover:bg-amber-600 text-black px-8 py-3 uppercase transition-colors">
              Armar Loadout
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
