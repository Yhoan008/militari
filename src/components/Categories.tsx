import heroImg from "../assets/Captura desde 2026-05-27 12-02-43.png"
import img2 from "../assets/Captura desde 2026-05-27 12-02-55.png"
import img3 from "../assets/Captura desde 2026-05-27 12-03-03.png"
import img4 from "../assets/Captura desde 2026-05-27 12-03-41.png"
import img5 from "../assets/Captura desde 2026-05-27 12-03-48.png"

const categories = [
  { name: "Gorras", image: img2, desc: "Tácticas, boonies, patrol caps" },
  { name: "Accesorios", image: img3, desc: "Parches, morale patches, llaveros" },
  { name: "Camping", image: img4, desc: "Carpas, sleeping bags, cocina" },
  { name: "Seguridad", image: img5, desc: "Chalecos, cascos, protecciones" },
  { name: "Táctico", image: heroImg, desc: "MOLLE, correajes, fundas" },
  { name: "Militar", image: img2, desc: "Uniformes, botas, equipo" },
  { name: "Salud", image: img3, desc: "IFAK, torniquetes, vendas" },
  { name: "Ropa", image: img4, desc: "Camisetas, pantalones, chaquetas" },
]

export default function Categories() {
  return (
    <section id="categorias" className="py-24 bg-carbon-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-jetbrains text-xs tracking-[0.3em] text-amber-400 uppercase mb-3">/// Categorías</p>
          <h2 className="font-oswald text-4xl md:text-5xl uppercase text-white">Explorar por categoría</h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href={`/categoria/${cat.name.toLowerCase()}`}
              className="group relative overflow-hidden border border-carbon-700 bg-carbon-900 hover:border-amber-500 transition-all duration-300"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-900 via-carbon-900/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-oswald text-xl uppercase text-white tracking-wider">{cat.name}</h3>
                <p className="font-jetbrains text-xs text-steel-400 mt-1">{cat.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
