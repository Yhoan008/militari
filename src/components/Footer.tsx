import logo from "../assets/logo.png"

const sections: [string, string[]][] = [
  ["Productos", ["Gorras", "Accesorios", "Camping", "Táctico"]],
  ["Soporte", ["Envíos", "Cambios", "Garantía", "FAQ"]],
  ["Legal", ["Términos", "Privacidad", "Cookies"]],
]

export default function Footer() {
  return (
    <footer className="border-t border-carbon-700 bg-carbon-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="MILITARI" className="h-8 w-auto" />
              <span className="font-oswald text-xl tracking-widest text-amber-400 uppercase">Militari</span>
            </div>
            <p className="font-jetbrains text-xs text-steel-400 leading-relaxed">
              Equipamiento táctico y militar de alta calidad. Para profesionales y entusiastas.
            </p>
          </div>
          {sections.map(([title, links]) => (
            <div key={title}>
              <h4 className="font-oswald text-sm uppercase tracking-widest text-amber-400 mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="font-jetbrains text-xs text-steel-400 hover:text-amber-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-carbon-700 pt-6 text-center">
          <p className="font-jetbrains text-xs text-steel-500 tracking-wider">
            &copy; {new Date().getFullYear()} MILITARI — Todos los derechos reservados
          </p>
        </div>
      </div>
    </footer>
  )
}
