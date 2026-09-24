import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useUiStore = create(persist((set) => ({
  cartOpen: false,
  mobileOpen: false,
  toast: '',
  order: null,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  openMobile: () => set({ mobileOpen: true }),
  closeMobile: () => set({ mobileOpen: false }),
  showToast: (toast) => {
    set({ toast })
    window.setTimeout(() => set({ toast: '' }), 2200)
  },
  saveOrder: (order) => set({ order }),
}), { name: 'hushly-ui', partialize: (state) => ({ order: state.order }) }))
