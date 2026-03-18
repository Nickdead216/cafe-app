export default function About() {
  const values = [
    { emoji: '🌱', title: 'Origen sostenible', desc: 'Trabajamos directamente con agricultores de Colombia, Etiopía y Guatemala para asegurar un café de calidad y comercio justo.' },
    { emoji: '👨‍🍳', title: 'Artesanal al 100%', desc: 'Cada producto es elaborado a mano por nuestro equipo. Sin procesos industriales, sin atajos.' },
    { emoji: '❤️', title: 'Comunidad primero', desc: 'Somos parte del barrio. Apoyamos eventos locales y creemos que un buen café une a las personas.' },
  ]

  const team = [
    { name: 'Valentina Torres', role: 'Barista jefa & fundadora', emoji: '👩‍🦱' },
    { name: 'Matías Rojas', role: 'Chef de repostería', emoji: '👨‍🍳' },
    { name: 'Camila Vega', role: 'Atención al cliente', emoji: '👩‍🦰' },
  ]

  return (
    <section id="nosotros" className="py-24 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Título */}
        <div className="text-center mb-16">
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Nuestra historia
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-stone-800 mb-4">
            Más que un café,<br/>
            <span className="text-orange-500">un estilo de vida</span>
          </h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Nacimos en 2019 con una idea simple: crear un espacio donde la gente pudiera 
            desconectarse del ruido y reconectarse con lo esencial. Una buena taza, buena 
            música y buena compañía.
          </p>
        </div>

        {/* Valores */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map(v => (
            <div key={v.title}
              className="bg-white rounded-2xl p-8 shadow-sm border border-orange-100 hover:shadow-lg hover:border-orange-200 transition-all">
              <div className="text-4xl mb-4">{v.emoji}</div>
              <h3 className="font-bold text-stone-800 text-lg mb-2">{v.title}</h3>
              <p className="text-stone-400 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Equipo */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-black text-stone-800">El equipo detrás de CaféBloom</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {team.map(t => (
            <div key={t.name}
              className="bg-white rounded-2xl p-8 text-center shadow-sm border border-orange-100 hover:shadow-lg transition-all">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-200 to-rose-200 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                {t.emoji}
              </div>
              <h4 className="font-bold text-stone-800 text-lg">{t.name}</h4>
              <p className="text-orange-500 text-sm font-medium mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}