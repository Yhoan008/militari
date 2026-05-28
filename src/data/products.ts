import img1 from "../assets/Captura desde 2026-05-27 12-02-43.png"
import img2 from "../assets/Captura desde 2026-05-27 12-02-55.png"
import img3 from "../assets/Captura desde 2026-05-27 12-03-03.png"
import img4 from "../assets/Captura desde 2026-05-27 12-03-41.png"
import img5 from "../assets/Captura desde 2026-05-27 12-03-48.png"

export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  desc: string
}

const allImages = [img1, img2, img3, img4, img5]

function pick(catIndex: number): string {
  return allImages[catIndex % allImages.length]
}

export const products: Product[] = [
  // Gorras
  { id: "g1", name: "Patrol Cap Ripstop", category: "Gorras", price: 24.90, image: pick(0), desc: "Gorra tactical ripstop ajustable" },
  { id: "g2", name: "Boonie Hat Camo", category: "Gorras", price: 29.90, image: pick(0), desc: "Sombrero boonie con patrón multicam" },
  { id: "g3", name: "Beanie Térmico", category: "Gorras", price: 19.90, image: pick(0), desc: "Gorro térmico para clima frío" },
  { id: "g4", name: "Snapback Táctico", category: "Gorras", price: 22.90, image: pick(0), desc: "Snapback bordado con parche velcro" },

  // Accesorios
  { id: "a1", name: "Parche Cruz", category: "Accesorios", price: 8.90, image: pick(1), desc: "Morale patch bordado 8x6 cm" },
  { id: "a2", name: "Llavero Táctico", category: "Accesorios", price: 12.90, image: pick(1), desc: "Llavero de acero con mosquetón" },
  { id: "a3", name: "Parche Bandera", category: "Accesorios", price: 6.90, image: pick(1), desc: "Parche bordado de bandera" },
  { id: "a4", name: "Cordón 550", category: "Accesorios", price: 9.90, image: pick(1), desc: "100 ft paracord 550 libra" },

  // Camping
  { id: "c1", name: "Carpa 2 Personas", category: "Camping", price: 189.90, image: pick(2), desc: "Carpa ligera impermeable 2 pers" },
  { id: "c2", name: "Sleeping Bag Térmico", category: "Camping", price: 89.90, image: pick(2), desc: "Saco de dormir -10°C" },
  { id: "c3", name: "Hornillo Portátil", category: "Camping", price: 34.90, image: pick(2), desc: "Estufa plegable a gas" },
  { id: "c4", name: "Cantimplora Acero", category: "Camping", price: 27.90, image: pick(2), desc: "Cantimplora 1L acero inoxidable" },

  // Seguridad
  { id: "s1", name: "Chaleco NIJ IV", category: "Seguridad", price: 459.90, image: pick(3), desc: "Chaleco portaplacas nivel IV" },
  { id: "s2", name: "Casco ACH", category: "Seguridad", price: 289.90, image: pick(3), desc: "Casco ballistico ACH" },
  { id: "s3", name: "Gafas Tácticas", category: "Seguridad", price: 49.90, image: pick(3), desc: "Gafas de protección ANSI Z87.1" },
  { id: "s4", name: "Rodilleras", category: "Seguridad", price: 39.90, image: pick(3), desc: "Rodilleras tácticas acolchadas" },

  // Táctico
  { id: "t1", name: "Chaleco MOLLE", category: "Táctico", price: 149.90, image: pick(4), desc: "Chaleco táctico sistema MOLLE" },
  { id: "t2", name: "Funda Universal", category: "Táctico", price: 34.90, image: pick(4), desc: "Funda táctica universal ajustable" },
  { id: "t3", name: "Cinturón Táctico", category: "Táctico", price: 44.90, image: pick(4), desc: "Cinturón rígido con cobra buckle" },
  { id: "t4", name: "Panel de utilidad", category: "Táctico", price: 29.90, image: pick(4), desc: "Panel organizador MOLLE 6x8" },

  // Militar
  { id: "m1", name: "Bota Táctica", category: "Militar", price: 129.90, image: pick(0), desc: "Bota militar cuero/nylex" },
  { id: "m2", name: "Uniforme ACU", category: "Militar", price: 89.90, image: pick(0), desc: "Uniforme digital ACU completo" },
  { id: "m3", name: "Mochila 60L", category: "Militar", price: 119.90, image: pick(0), desc: "Mochila militar 60L Molle" },
  { id: "m4", name: "Guantes Tácticos", category: "Militar", price: 39.90, image: pick(0), desc: "Guantes con protección knuckle" },

  // Salud
  { id: "h1", name: "IFAK Completo", category: "Salud", price: 69.90, image: pick(1), desc: "Kit médico individual de combate" },
  { id: "h2", name: "Torniquete CAT", category: "Salud", price: 24.90, image: pick(1), desc: "Torniquete CAT Gen7" },
  { id: "h3", name: "Venda Israelí", category: "Salud", price: 12.90, image: pick(1), desc: "Venda compresiva israelí 6''" },
  { id: "h4", name: "Bolsa Médica", category: "Salud", price: 44.90, image: pick(1), desc: "Bolsa médica plegable cruz roja" },

  // Ropa
  { id: "r1", name: "Camiseta Táctica", category: "Ropa", price: 34.90, image: pick(2), desc: "Camiseta dri-fit cuello redondo" },
  { id: "r2", name: "Pantalón Cargo", category: "Ropa", price: 59.90, image: pick(2), desc: "Pantalón cargo táctico ripstop" },
  { id: "r3", name: "Chaqueta Softshell", category: "Ropa", price: 89.90, image: pick(2), desc: "Chaqueta softshell cortaviento" },
  { id: "r4", name: "Parka Invierno", category: "Ropa", price: 149.90, image: pick(2), desc: "Parka térmica impermeable" },
]

export const categories = [
  "Gorras", "Accesorios", "Camping", "Seguridad",
  "Táctico", "Militar", "Salud", "Ropa",
]

export function getProductsByCategory(cat: string): Product[] {
  return products.filter((p) => p.category.toLowerCase() === cat.toLowerCase())
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
