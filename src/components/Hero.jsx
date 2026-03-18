export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center pt-20">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* Texto */}
        <div>
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            ✨ Abierto todos los días 8am – 8pm
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-stone-800 leading-tight mb-6">
            Tu rincón favorito para el
            <span className="text-orange-500"> café perfecto</span>
          </h1>
          <p className="text-stone-500 text-lg leading-relaxed mb-8">
            En CaféBloom creemos que cada taza cuenta una historia. 
            Granos de origen único, repostería artesanal y un ambiente 
            que invita a quedarse.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#menu"
              className="bg-orange-500 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-orange-600 transition-all hover:scale-105 shadow-lg shadow-orange-200">
              Ver menú completo
            </a>
            <a href="#nosotros"
              className="border-2 border-stone-300 text-stone-700 px-8 py-3.5 rounded-full font-semibold hover:border-orange-400 hover:text-orange-500 transition-colors">
              Nuestra historia
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12">
            {[
              { val: '5+', label: 'Años de experiencia' },
              { val: '200+', label: 'Clientes diarios' },
              { val: '15+', label: 'Variedades de café' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-black text-orange-500">{s.val}</div>
                <div className="text-xs text-stone-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="relative flex justify-center">
          <div className="w-80 h-80 bg-gradient-to-br from-orange-400 to-rose-400 rounded-full flex items-center justify-center shadow-2xl shadow-orange-200">
            <span className="text-9xl">☕</span>
          </div>
          {/* Floating cards */}
          <div className="absolute top-8 -left-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <div>
              <div className="font-bold text-stone-800 text-sm">4.9 / 5.0</div>
              <div className="text-xs text-stone-400">+500 reseñas</div>
            </div>
          </div>
          <div className="absolute bottom-8 -right-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
            <span className="text-2xl">🥐</span>
            <div>
              <div className="font-bold text-stone-800 text-sm">Repostería fresca</div>
              <div className="text-xs text-stone-400">Horneado cada mañana</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}