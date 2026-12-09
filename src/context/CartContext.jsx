import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { PRODUCT_MAP } from '../data/products'

const CartContext = createContext(null)
const STORAGE_KEY = 'menstyle_cart_v1'
const MAX_QUANTITY = 10
const FREE_SHIPPING_THRESHOLD = 150
const SHIPPING_RATE = 9.95

function readStoredCart() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && PRODUCT_MAP[item.id])
      .map((item) => ({
        id: item.id,
        quantity: Math.min(Math.max(Math.floor(Number(item.quantity) || 1), 1), MAX_QUANTITY),
      }))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage may be unavailable (private mode); cart still works for the session.
    }
  }, [items])

  function addItem(productId, quantity = 1) {
    if (!PRODUCT_MAP[productId]) return
    const amount = Math.min(Math.max(Math.floor(quantity) || 1, 1), MAX_QUANTITY)
    setItems((current) => {
      const existing = current.find((item) => item.id === productId)
      if (existing) {
        return current.map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.min(item.quantity + amount, MAX_QUANTITY) }
            : item,
        )
      }
      return [...current, { id: productId, quantity: amount }]
    })
  }

  function removeItem(productId) {
    setItems((current) => current.filter((item) => item.id !== productId))
  }

  function updateQuantity(productId, quantity) {
    const next = Math.min(Math.max(Math.floor(quantity) || 1, 1), MAX_QUANTITY)
    setItems((current) =>
      current.map((item) => (item.id === productId ? { ...item, quantity: next } : item)),
    )
  }

  function clearCart() {
    setItems([])
  }

  const detailedItems = useMemo(
    () =>
      items
        .map((item) => {
          const product = PRODUCT_MAP[item.id]
          if (!product) return null
          return {
            ...item,
            product,
            lineTotal: Number((product.price * item.quantity).toFixed(2)),
          }
        })
        .filter(Boolean),
    [items],
  )

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  )

  const subtotal = useMemo(
    () => Number(detailedItems.reduce((total, item) => total + item.lineTotal, 0).toFixed(2)),
    [detailedItems],
  )

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_RATE
  const total = Number((subtotal + shipping).toFixed(2))
  const freeShippingRemaining = Math.max(0, Number((FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)))

  const value = {
    items,
    detailedItems,
    itemCount,
    subtotal,
    shipping,
    total,
    freeShippingRemaining,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
