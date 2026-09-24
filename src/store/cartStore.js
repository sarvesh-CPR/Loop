import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCart = create(persist((set, get) => ({
  items: [],
  add: (product, quantity = 1) => set((state) => {
    const found = state.items.find((item) => item.id === product.id)
    return { items: found ? state.items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item) : [...state.items, { ...product, quantity }] }
  }),
  update: (id, quantity) => set((state) => ({ items: quantity < 1 ? state.items.filter((item) => item.id !== id) : state.items.map((item) => item.id === id ? { ...item, quantity } : item) })),
  remove: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  clear: () => set({ items: [] }),
  count: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
  subtotal: 0,
}), {
  name: 'hushly-cart',
  partialize: (state) => ({ items: state.items }),
}))

useCart.subscribe((state) => {
  useCart.setState({ subtotal: state.items.reduce((sum, item) => sum + item.price * item.quantity, 0) })
})
