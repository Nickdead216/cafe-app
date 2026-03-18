import { useState } from 'react'
import { categories, menuItems } from '../data/menuData'

export default function Menu({ onAdd }) {
  const [active, setActive] = useState('todos')

  const filtered = active === 'todos'
    ? menuItems
    : menuItems.filter(item => item.category === active)

  return (
    <section id="menú" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Título */}
        <div className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Nuestro menú
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-stone-800 mb-4">
            Algo para cada momento
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Desde el primer café de la mañana hasta el postre de la tarde, 
            tenemos todo lo que necesitas.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                active === cat.id
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-200 scale-105'
                  : 'bg-stone-100 text-stone-600 hover:bg-orange-100 hover:text-orange-600'
              }`}>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid de productos */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <div key={item.id}
              className="group bg-gradient-to-br from-stone-50 to-orange-50 rounded-2xl p-6 border border-stone-100 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100 transition-all hover:-translate-y-1">
              <div className="text-5xl mb-4">{item.emoji}</div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-bold text-stone-800 text-lg leading-tight">{item.name}</h3>
                <span className="bg-orange-500 text-white text-sm font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  ${item.price.toLocaleString()}
                </span>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed">{item.desc}</p>
              <button
                onClick={() => onAdd(item)}
                className="mt-4 w-full bg-white border border-stone-200 text-stone-700 py-2 rounded-xl text-sm font-semibold group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-all">
                Agregar al pedido
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}