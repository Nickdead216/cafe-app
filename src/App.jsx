import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Reviews from './components/Reviews'
import Footer from './components/Footer'
import Cart from './components/Cart'

function App() {
  const [cartItems, setCartItems] = useState([])

  const addToCart = (item) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === item.id)
      if (exists) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id))
  }

  const clearCart = () => setCartItems([])

  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Menu onAdd={addToCart} />
      <About />
      <Reviews />
      <Footer />
      <Cart items={cartItems} onRemove={removeFromCart} onClear={clearCart} />
    </div>
  )
}

export default App