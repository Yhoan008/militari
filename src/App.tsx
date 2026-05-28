import { BrowserRouter, Routes, Route } from "react-router-dom"
import { CartProvider } from "./context/CartContext"
import Header from "./components/Header"
import Cart from "./components/Cart"
import Footer from "./components/Footer"
import WhatsAppChat from "./components/WhatsAppChat"
import HomePage from "./pages/HomePage"
import CategoryPage from "./pages/CategoryPage"
import ProductPage from "./pages/ProductPage"

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <Cart />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/categoria/:category" element={<CategoryPage />} />
              <Route path="/producto/:id" element={<ProductPage />} />
            </Routes>
          </main>
          <Footer />
          {/*<WhatsAppChat /> */}
        </div>
      </CartProvider>
    </BrowserRouter>
  )
}
