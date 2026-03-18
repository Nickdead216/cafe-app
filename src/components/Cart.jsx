import { useState } from 'react'

export default function Cart({ items, onRemove, onClear }) {
  const [open, setOpen] = useState(false)

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const count = items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <>
      {/* Botón flotante */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-orange-500 text-white w-16 h-16 rounded-full shadow-xl shadow-orange-200 flex items-center justify-center text-2xl hover:bg-orange-600 transition-all hover:scale-110">
        🛒
        {count > 0 && (
          <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {count}
          </span>
        )}
      </button>

      {/* Panel lateral */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}/>

          {/* Drawer */}
          <div className="relative bg-white w-full max-w-sm h-full flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
              <div>
                <h3 className="font-black text-stone-800 text-xl">Tu pedido</h3>
                <p className="text-stone-400 text-sm">{count} {count === 1 ? 'producto' : 'productos'}</p>
              </div>
              <button onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 transition-colors">
                ✕
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <span className="text-6xl">🛒</span>
                  <p className="text-stone-400 font-medium">Tu carrito está vacío</p>
                  <p className="text-stone-300 text-sm">Agrega algo del menú para empezar</p>
                  <button onClick={() => setOpen(false)}
                    className="bg-orange-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors">
                    Ver menú
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map(item => (
                    <div key={item.id}
                      className="flex items-center gap-3 bg-stone-50 rounded-xl p-3 border border-stone-100">
                      <span className="text-2xl">{item.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-stone-800 text-sm truncate">{item.name}</p>
                        <p className="text-orange-500 text-sm font-bold">
                          ${(item.price * item.qty).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-orange-100 text-orange-600 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                          {item.qty}
                        </span>
                        <button onClick={() => onRemove(item.id)}
                          className="w-6 h-6 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center text-xs hover:bg-rose-200 transition-colors">
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer con total */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-stone-100">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-stone-500 font-medium">Total</span>
                  <span className="text-2xl font-black text-stone-800">
                    ${total.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => { alert('¡Pedido enviado! Gracias por tu compra 🎉'); onClear(); setOpen(false) }}
                  className="w-full bg-orange-500 text-white py-3.5 rounded-full font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200">
                  Confirmar pedido 🎉
                </button>
                <button onClick={onClear}
                  className="w-full mt-2 text-stone-400 text-sm hover:text-rose-500 transition-colors py-2">
                  Vaciar carrito
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}