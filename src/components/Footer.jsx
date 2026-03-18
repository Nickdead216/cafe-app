export default function Footer() {
  return (
    <footer id="contacto" className="bg-stone-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Logo y descripción */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">☕</span>
              <span className="font-bold text-xl">Café<span className="text-orange-500">Bloom</span></span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Un espacio donde el buen café y la repostería artesanal 
              se encuentran. Bienvenido a tu nuevo rincón favorito.
            </p>
            <div className="flex gap-3 mt-6">
              {['📘','📸','🐦'].map((icon, i) => (
                <button key={i}
                  className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors text-lg">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Horarios */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-orange-400">Horarios</h4>
            <div className="space-y-2 text-sm text-stone-400">
              {[
                { day: 'Lunes – Viernes', hours: '8:00 – 20:00' },
                { day: 'Sábado',          hours: '9:00 – 21:00' },
                { day: 'Domingo',         hours: '10:00 – 18:00' },
              ].map(h => (
                <div key={h.day} className="flex justify-between border-b border-stone-800 pb-2">
                  <span>{h.day}</span>
                  <span className="text-white font-medium">{h.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-orange-400">Contacto</h4>
            <div className="space-y-3 text-sm text-stone-400">
              {[
                { icon: '📍', text: 'Av. Providencia 1234, Santiago' },
                { icon: '📞', text: '+56 9 1234 5678' },
                { icon: '✉️', text: 'hola@cafebloom.cl' },
              ].map(c => (
                <div key={c.text} className="flex items-start gap-3">
                  <span className="text-lg">{c.icon}</span>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-stone-500">
          <span>© 2026 CaféBloom. Todos los derechos reservados.</span>
          <span>Hecho con ☕ y React</span>
        </div>
      </div>
    </footer>
  )
}