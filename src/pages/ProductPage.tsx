import { useState } from "react"
import { useParams, Link } from "react-router-dom"
import { getProductById, getProductsByCategory } from "../data/products"
import { useCart } from "../context/CartContext"
import type { Product } from "../data/products"

const featuresMap: Record<string, string[]> = {
  Gorras: [
    "Confección en ripstop 65% poliéster / 35% algodón",
    "Costuras reforzadas de triple pespunte",
    "Correa ajustable con velcro trasero",
    "Ojillos de ventilación metálicos",
    "Tratamiento antimicrobiano permanente",
    "Protección UV 50+ certificada",
  ],
  Accesorios: [
    "Fabricado en materiales de grado militar",
    "Resistencia a la corrosión y al agua",
    "Costura de alta resistencia con hilo nylon",
    "Pruebas de tracción superiores a 50 kg",
    "Diseño compacto de perfil bajo",
    "Compatibilidad con sistema MOLLE/PALS",
  ],
  Camping: [
    "Construcción con materiales de última generación",
    "Tratamiento impermeable DWR 10.000 mm",
    "Sellado de costuras en caliente",
    "Compresibilidad ultraligera para transporte",
    "Sistema de montaje rápido en 2 minutos",
    "Resistencia comprobada a temperaturas extremas",
  ],
  Seguridad: [
    "Certificado NIJ 0101.06 Nivel III+",
    "Placa balística de polietileno UHMWPE",
    "Cubierta anti-tea con tratamiento hidrofóbico",
    "Sistema de ajuste rápido lateral",
    "Peso optimizado sin comprometer protección",
    "Pruebas de impacto superadas en laboratorio",
  ],
  Táctico: [
    "Tejido Cordura 500D de alta tenacidad",
    "Sistema de fijación modular MOLLE",
    "Hebilla Cobra de acero inoxidable",
    "Costura doble con hilo bonded nylon",
    "Refuerzos en puntos de alta tensión",
    "Compatibilidad con portaplacas estándar",
  ],
  Militar: [
    "Telas con especificación militar MIL-SPEC",
    "Tratamiento ignífugo FR certificado",
    "Costuras con hilo resistente al calor",
    "Cierres YKK de alta resistencia",
    "Bolsillos utilitarios con drenaje",
    "Lavado industrial sin pérdida de propiedades",
  ],
  Salud: [
    "Esterilización de grado médico certificada",
    "Empaque termosellado de barrera",
    "Componentes libres de látex",
    "Fecha de expiración extendida 5 años",
    "Instrucciones visibles en condiciones de baja luz",
    "Cumplimiento norma TCCC (Tactical Combat Casualty Care)",
  ],
  Ropa: [
    "Corte ergonómico con refuerzo en rodillas y codos",
    "Tejido ripstop anti-rasgaduras",
    "Tratamiento antimanchas y resistente al agua",
    "Costuras planas para reducir rozaduras",
    "Elasticidad estratégica en puntos de movimiento",
    "Cintura ajustable con cinturón integrado",
  ],
}

const qualityChecks = [
  {
    title: "Inspección de Materiales",
    desc: "Cada lote es verificado contra especificaciones MIL-SPEC antes de la producción.",
  },
  {
    title: "Pruebas de Resistencia",
    desc: "Muestras aleatorias se someten a pruebas de tracción, abrasión y desgarro.",
  },
  {
    title: "Control de Costuras",
    desc: "Inspección visual y mecánica de cada costura con tolerancia de ±1 mm.",
  },
  {
    title: "Certificación Final",
    desc: "Producto aprobado solo tras superar pruebas funcionales y de seguridad.",
  },
]

function Gallery({ product }: { product: Product }) {
  const categoryProducts = getProductsByCategory(product.category)
  const allImages = [product.image, ...categoryProducts.map((p) => p.image).filter((img) => img !== product.image)]
  const uniqueImages = [...new Set(allImages)].slice(0, 4)
  const [selected, setSelected] = useState(0)

  return (
    <div className="space-y-4">
      <div className="aspect-square bg-carbon-800 border border-carbon-700 overflow-hidden">
        <img
          src={uniqueImages[selected] || product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
        />
      </div>
      {uniqueImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {uniqueImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`aspect-square bg-carbon-800 border overflow-hidden transition-colors ${
                i === selected ? "border-amber-500" : "border-carbon-700 hover:border-steel-400"
              }`}
            >
              <img
                src={img}
                alt={`${product.name} vista ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ProductInfo({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)

  return (
    <div>
      <p className="font-jetbrains text-[10px] tracking-[0.3em] text-amber-400 uppercase mb-2">
        /// {product.category}
      </p>
      <h1 className="font-oswald text-4xl md:text-5xl uppercase text-white leading-tight">
        {product.name}
      </h1>
      <div className="w-16 h-0.5 bg-amber-500 my-5" />
      <p className="font-jetbrains text-sm text-steel-300 leading-relaxed">
        {product.desc}
      </p>

      <div className="mt-6 py-5 border-y border-carbon-700">
        <span className="font-jetbrains text-3xl text-amber-400">
          ${product.price.toFixed(2)}
        </span>
        <p className="font-jetbrains text-[10px] text-steel-400 uppercase tracking-wider mt-1">
          Precio final sin impuestos adicionales
        </p>
      </div>

      {/* Quantity + Add to Cart */}
      <div className="flex items-center gap-4 mt-6">
        <div className="flex items-center border border-carbon-700 bg-carbon-800">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="px-3 py-3 text-steel-300 hover:text-amber-400 transition-colors font-jetbrains text-sm"
          >
            −
          </button>
          <span className="px-4 py-3 font-jetbrains text-sm text-white border-x border-carbon-700 min-w-[3rem] text-center">
            {qty}
          </span>
          <button
            onClick={() => setQty(qty + 1)}
            className="px-3 py-3 text-steel-300 hover:text-amber-400 transition-colors font-jetbrains text-sm"
          >
            +
          </button>
        </div>
        <button
          onClick={() => {
            for (let i = 0; i < qty; i++) addItem(product)
          }}
          className="flex-1 font-oswald text-sm tracking-widest bg-amber-500 hover:bg-amber-600 text-black px-6 py-3 uppercase transition-colors"
        >
          Agregar al Carrito
        </button>
      </div>
    </div>
  )
}

function Features({ category }: { category: string }) {
  const items = featuresMap[category] || featuresMap["Táctico"]

  return (
    <section>
      <p className="font-jetbrains text-[10px] tracking-[0.3em] text-amber-400 uppercase mb-2">
        /// Características
      </p>
      <h2 className="font-oswald text-2xl uppercase text-white mb-5">
        Especificaciones Técnicas
      </h2>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 shrink-0" />
            <span className="font-jetbrains text-xs text-steel-300 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function QualityControl() {
  return (
    <section className="bg-carbon-800 border border-carbon-700 p-6 md:p-8">
      <p className="font-jetbrains text-[10px] tracking-[0.3em] text-amber-400 uppercase mb-2">
        /// Control de Calidad
      </p>
      <h2 className="font-oswald text-2xl uppercase text-white mb-6">
        Proceso de Certificación
      </h2>
      <div className="space-y-5">
        {qualityChecks.map((qc, i) => (
          <div key={i} className="flex gap-4">
            <span className="font-oswald text-lg text-amber-500 shrink-0 w-8">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-oswald text-sm uppercase text-white tracking-wider">
                {qc.title}
              </h3>
              <p className="font-jetbrains text-[11px] text-steel-400 mt-1 leading-relaxed">
                {qc.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function RelatedProducts({ product }: { product: Product }) {
  const related = getProductsByCategory(product.category).filter(
    (p) => p.id !== product.id
  )
  const { addItem } = useCart()

  if (related.length === 0) return null

  return (
    <section>
      <p className="font-jetbrains text-[10px] tracking-[0.3em] text-amber-400 uppercase mb-2">
        /// Relacionados
      </p>
      <h2 className="font-oswald text-2xl uppercase text-white mb-6">
        Productos Relacionados
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {related.slice(0, 4).map((rp) => (
          <div key={rp.id} className="border border-carbon-700 bg-carbon-900 group hover:border-amber-500 transition-all duration-300 flex flex-col">
            <Link to={`/producto/${rp.id}`} className="aspect-[4/3] overflow-hidden block">
              <img
                src={rp.image}
                alt={rp.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
            <div className="p-3 flex flex-col flex-1">
              <Link to={`/producto/${rp.id}`}>
                <h3 className="font-oswald text-sm uppercase text-white tracking-wider group-hover:text-amber-400 transition-colors">
                  {rp.name}
                </h3>
              </Link>
              <p className="font-jetbrains text-[10px] text-steel-400 uppercase tracking-wider mt-1">
                {rp.category}
              </p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-carbon-700">
                <span className="font-jetbrains text-sm text-amber-400">
                  ${rp.price.toFixed(2)}
                </span>
                <button
                  onClick={() => addItem(rp)}
                  className="font-oswald text-[10px] tracking-widest bg-amber-500 hover:bg-amber-600 text-black px-3 py-1.5 uppercase transition-colors"
                >
                  Agregar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const product = id ? getProductById(id) : undefined

  if (!product) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-jetbrains text-sm text-steel-400">Producto no encontrado.</p>
          <Link
            to="/"
            className="inline-block mt-4 font-oswald text-sm tracking-widest text-amber-400 hover:text-amber-500 uppercase transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-jetbrains text-xs text-steel-400 mb-8 uppercase tracking-wider">
          <Link to="/" className="hover:text-amber-400 transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <Link
            to={`/categoria/${product.category.toLowerCase()}`}
            className="hover:text-amber-400 transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-amber-400">{product.name}</span>
        </div>

        {/* Product Hero */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Gallery product={product} />
          <ProductInfo product={product} />
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Features category={product.category} />
          <QualityControl />
        </div>

        {/* Related Products */}
        <RelatedProducts product={product} />
      </div>
    </div>
  )
}
