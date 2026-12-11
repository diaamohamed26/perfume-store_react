import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorage('perfume-wishlist', [])

  const toggleWishlist = (product) => {
    setItems((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product]
    )
  }

  const isFavorite = (id) => items.some((item) => item.id === id)

  return (
    <WishlistContext.Provider value={{ items, toggleWishlist, isFavorite }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => useContext(WishlistContext)
