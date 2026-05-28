import { useParams, Link } from "react-router-dom"
import { getProductsByCategory, categories } from "../data/products"
import { useCart } from "../context/CartContext"
import type { Product } from "../data/products"

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  return (
    <div className="border border-carbon-700 bg-carbon-900 group hover:border-amber-500 transition-all duration-300 flex flex-col">
      <Link to={`/producto/${product.id}`} className="aspect-[4/3] overflow-hidden block">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/producto/${product.id}`}>
          <h3 className="font-oswald text-base uppercase text-white tracking-wider group-hover:text-amber-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="font-jetbrains text-[10px] text-steel-400 uppercase tracking-wider mt-1">
          {product.category}
        </p>
        <p className="font-jetbrains text-xs text-steel-300 mt-2 leading-relaxed flex-1">
          {product.desc}
        </p>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-carbon-700">
          <span className="font-jetbrains text-lg text-amber-400">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => addItem(product)}
            className="font-oswald text-xs tracking-widest bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 uppercase transition-colors"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>()
  const decoded = decodeURIComponent(category ?? "")
  const currentCat = categories.find(
    (c) => c.toLowerCase() === decoded.toLowerCase()
  )
  const catProducts = currentCat ? getProductsByCategory(currentCat) : []

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-jetbrains text-xs text-steel-400 mb-8 uppercase tracking-wider">
          <Link to="/" className="hover:text-amber-400 transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-amber-400">{currentCat || "Categoría"}</span>
        </div>

        {/* Cabecera */}
        <div className="mb-12">
          <p className="font-jetbrains text-xs tracking-[0.3em] text-amber-400 uppercase mb-3">
            /// Productos
          </p>
          <h1 className="font-oswald text-5xl md:text-6xl uppercase text-white">
            {currentCat || "Categoría no encontrada"}
          </h1>
          <div className="w-16 h-0.5 bg-amber-500 mt-4" />
          <p className="font-jetbrains text-sm text-steel-300 mt-4">
            {catProducts.length} artículo{catProducts.length !== 1 ? "s" : ""} disponible{catProducts.length !== 1 ? "s" : ""}
          </p>
        </div>

        {!currentCat ? (
          <div className="text-center py-20">
            <p className="font-jetbrains text-sm text-steel-400">
              Categoría no encontrada.
            </p>
            <Link
              to="/"
              className="inline-block mt-4 font-oswald text-sm tracking-widest text-amber-400 hover:text-amber-500 uppercase transition-colors"
            >
              Volver al inicio
            </Link>
          </div>
        ) : catProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-jetbrains text-sm text-steel-400">
              No hay productos en esta categoría.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {catProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
