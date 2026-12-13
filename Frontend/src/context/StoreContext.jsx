import { createContext, useContext, useEffect, useState } from 'react'

const StoreContext = createContext()

export function StoreProvider({ children }) {
  // Local storage persisted cart
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('mangastore_cart')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  // Local storage persisted wishlist
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('mangastore_wishlist')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' })

  useEffect(() => {
    try {
      localStorage.setItem('mangastore_cart', JSON.stringify(cart))
    } catch {
      // ignore
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem('mangastore_wishlist', JSON.stringify(wishlist))
    } catch {
      // ignore
    }
  }, [wishlist])

  function showToast(message, severity = 'success') {
    setToast({ open: true, message, severity })
  }

  function hideToast() {
    setToast((prev) => ({ ...prev, open: false }))
  }

  function addToCart(manga) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === manga.id)
      if (exists) {
        return prev.map((item) =>
          item.id === manga.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item,
        )
      }
      return [...prev, { ...manga, quantity: 1 }]
    })
    showToast(`Added "${manga.title}" to cart!`)
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id))
    showToast('Item removed from cart', 'info')
  }

  function updateQuantity(id, delta) {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = (item.quantity || 1) + delta
            return newQty > 0 ? { ...item, quantity: newQty } : null
          }
          return item
        })
        .filter(Boolean),
    )
  }

  function toggleWishlist(manga) {
    setWishlist((prev) => {
      const isSaved = prev.some((item) => item.id === manga.id)
      if (isSaved) {
        showToast(`Removed "${manga.title}" from wishlist`, 'info')
        return prev.filter((item) => item.id !== manga.id)
      } else {
        showToast(`Saved "${manga.title}" to wishlist!`)
        return [...prev, manga]
      }
    })
  }

  function isWishlisted(id) {
    return wishlist.some((item) => item.id === id)
  }

  const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0)
  const cartTotal = cart.reduce((total, item) => total + (Number(item.price) || 0) * (item.quantity || 1), 0)

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        cartTotal,
        wishlist,
        toggleWishlist,
        isWishlisted,
        isCartOpen,
        setIsCartOpen,
        toast,
        hideToast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  return useContext(StoreContext)
}
