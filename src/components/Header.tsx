import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import logo from "../assets/logo.png"

const categories = [
  "Gorras", "Accesorios", "Camping", "Seguridad",
  "Táctico", "Militar", "Salud", "Ropa",
]

export default function Header() {
  const { totalItems, setIsOpen } = useCart()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-carbon-900/90 backdrop-blur-sm border-b border-carbon-700">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img src={logo} alt="MILITARI" className="h-10 w-auto" />
          <span className="font-oswald text-2xl tracking-widest text-amber-400 uppercase">Militari</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-xs uppercase tracking-wider font-jetbrains">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={`/categoria/${cat.toLowerCase()}`}
              className="text-steel-300 hover:text-amber-400 transition-colors"
            >
              {cat}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Buscar..."
              className="w-40 lg:w-56 bg-carbon-800 border border-carbon-700 text-steel-200 text-xs font-jetbrains px-3 py-2 pr-8 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-steel-500 uppercase tracking-wider"
            />
            <svg
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-steel-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
            </svg>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="relative text-steel-300 hover:text-amber-400 transition-colors p-1"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 bg-amber-500 text-black text-[9px] font-bold flex items-center justify-center font-jetbrains">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
