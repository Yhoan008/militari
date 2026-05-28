import { useCart } from "../context/CartContext"

export default function Cart() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice } = useCart()

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-carbon-800 border-l border-carbon-700 z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-carbon-700">
          <h2 className="font-oswald text-xl uppercase text-amber-400 tracking-wider">
            Carrito ({items.length})
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-steel-400 hover:text-amber-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col h-[calc(100%-64px)]">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <p className="font-jetbrains text-xs text-steel-400 text-center mt-12">
                El carrito está vacío
              </p>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 border border-carbon-700 bg-carbon-900 p-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-oswald text-sm uppercase text-white tracking-wider truncate">
                      {item.product.name}
                    </h3>
                    <p className="font-jetbrains text-[10px] text-steel-400 uppercase mt-0.5">
                      {item.product.category}
                    </p>
                    <p className="font-jetbrains text-sm text-amber-400 mt-2">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-6 h-6 border border-carbon-700 text-steel-300 hover:border-amber-500 hover:text-amber-400 text-xs transition-colors"
                      >
                        −
                      </button>
                      <span className="font-jetbrains text-xs text-steel-200 w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-6 h-6 border border-carbon-700 text-steel-300 hover:border-amber-500 hover:text-amber-400 text-xs transition-colors"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="ml-auto text-steel-500 hover:text-red-400 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-carbon-700 p-5 space-y-4">
              <div className="flex justify-between font-oswald text-lg uppercase text-white">
                <span>Total</span>
                <span className="text-amber-400">${totalPrice.toFixed(2)}</span>
              </div>
              <button className="w-full font-oswald text-sm tracking-widest bg-amber-500 hover:bg-amber-600 text-black py-3 uppercase transition-colors">
                Finalizar Compra
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
