import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '../types';
import { normalizeQuantityToStep } from '../utils/quantity';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  isCheckingOut: boolean;
  addItem: (product: Product) => void;
  updateQuantity: (productId: number, nextQuantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  setCheckingOut: (isCheckingOut: boolean) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      isCheckingOut: false,

      addItem: (product) =>
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.product.id === product.id
          );

          if (existingIndex === -1) {
            return {
              items: [...state.items, { product, quantity: product.step }],
            };
          }

          return {
            items: state.items.map((item, idx) =>
              idx === existingIndex
                ? { ...item, quantity: item.quantity + product.step }
                : item
            ),
          };
        }),

      updateQuantity: (productId, nextQuantity) =>
        set((state) => ({
          items: state.items.map((item) => {
            if (item.product.id !== productId) return item;
            const { value } = normalizeQuantityToStep(
              nextQuantity,
              item.product.step,
              item.product.minQty
            );
            return { ...item, quantity: value };
          }),
        })),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      setCheckingOut: (isCheckingOut) => set({ isCheckingOut }),
    }),
    {
      name: 'boutique-cart-storage',
      version: 1,
      // Only persist cart items; transient UI state resets cleanly on reload
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export const selectTotalQuantity = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectTotalPrice = (state: CartState): number =>
  state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
