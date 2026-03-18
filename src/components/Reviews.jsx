const reviews = [
  { name: 'Sofía M.', emoji: '👩‍🦳', rating: 5, text: 'El mejor cappuccino que he tomado en Santiago. El ambiente es increíble, perfecto para trabajar o simplemente relajarse. ¡Vuelvo cada semana!', date: 'Hace 2 días' },
  { name: 'Diego R.', emoji: '👨‍🦱', rating: 5, text: 'La tostada de aguacate es espectacular y el cold brew es adictivo. El equipo es súper amable y siempre recuerdan tu nombre. Totalmente recomendado.', date: 'Hace 1 semana' },
  { name: 'Fernanda L.', emoji: '👩‍🦰', rating: 5, text: 'Vine por el matcha latte y me quedé por el ambiente. La repostería es artesanal de verdad, se nota en cada bocado. Mi cafetería favorita sin duda.', date: 'Hace 2 semanas' },
  { name: 'Andrés K.', emoji: '🧑‍💻', rating: 4, text: 'Excelente lugar para trabajar remoto. Buena conexión WiFi, enchufes en todas las mesas y el ruido ambiente es el ideal. El café de especialidad es notable.', date: 'Hace 3 semanas' },
  { name: 'Isabella P.', emoji: '👩‍🎨', rating: 5, text: 'El cheesecake de frutos rojos es lo mejor que existe. Vine solo por el postre y terminé pidiendo un latte y quedándome 3 horas. Magia pura.', date: 'Hace 1 mes' },
  { name: 'Tomás V.', emoji: '👨‍🎓', rating: 5, text: 'Como estudiante busco lugares donde pueda concentrarme y CaféBloom lo tiene todo. Música suave, buen café y precios razonables para la calidad.', date: 'Hace 1 mes' },
]

export default function Reviews() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Título */}
        <div className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Opiniones
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-stone-800 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl text-yellow-400">★</span>
              ))}
            </div>
            <span className="font-bold text-stone-800 text-lg">4.9</span>
            <span className="text-stone-400 text-sm">· +500 reseñas verificadas</span>
          </div>
        </div>

        {/* Grid reseñas */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i}
              className="bg-gradient-to-br from-stone-50 to-orange-50 rounded-2xl p-6 border border-stone-100 hover:border-orange-200 hover:shadow-lg transition-all">
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-200 to-rose-200 rounded-full flex items-center justify-center text-2xl">
                  {r.emoji}
                </div>
                <div>
                  <div className="font-bold text-stone-800">{r.name}</div>
                  <div className="text-xs text-stone-400">{r.date}</div>
                </div>
                <div className="ml-auto flex">
                  {[...Array(r.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
              </div>
              <p className="text-stone-500 text-sm leading-relaxed">"{r.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}