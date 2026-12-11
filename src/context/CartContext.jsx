import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('perfume-cart', [])

  const addToCart = (product) => {
    setItems((current) => {
      const found = current.find((item) => item.id === product.id)
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => setItems((current) => current.filter((item) => item.id !== id))

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return
    setItems((current) => current.map((item) => item.id === id ? { ...item, quantity } : item))
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, count, total }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
