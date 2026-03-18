import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">☕</span>
          <span className="font-bold text-2xl text-amber-800 tracking-tight">Café<span className="text-orange-500">Bloom</span></span>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {['Inicio','Menú','Nosotros','Contacto'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="text-stone-600 hover:text-orange-500 font-medium transition-colors text-sm">
              {item}
            </a>
          ))}
          <a href="#menu"
            className="bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors">
            Ver menú
          </a>
        </div>

        {/* Mobile burger */}
        <button className="md:hidden text-stone-700" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-stone-100 px-6 py-4 flex flex-col gap-4">
          {['Inicio','Menú','Nosotros','Contacto'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-stone-600 hover:text-orange-500 font-medium transition-colors">
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}