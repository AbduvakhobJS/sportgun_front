import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import axios from 'axios';

// Backend URL ni o'zingizga moslang
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const useProductStore = create(
  persist(
    (set, get) => ({
      products: [],
      categories: [],
      cart: [],

      fetchCategories: async () => {
        try {
          const res = await axios.get(`${API_URL}/categories`);
          set({ categories: res.data });
        } catch (err) {
          console.error("Kategoriyalarni yuklashda xato:", err);
        }
      },
      
      fetchProducts: async () => {
        try {
          const res = await axios.get(`${API_URL}/products`);
          set({ products: res.data });
        } catch (err) {
          console.error("Mahsulotlarni yuklashda xatolik:", err);
        }
      },

      addToCart: (product) => {
        const { cart } = get();
        // Bir xil mahsulotni tekshirish (ixtiyoriy)
        const exists = cart.find(item => item._id === product._id);
        if (exists) {
          set({
            cart: cart.map(item => 
              item._id === product._id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
            )
          });
        } else {
          set({ cart: [...cart, { ...product, quantity: 1 }] });
        }
      },

      removeFromCart: (productId) => {
        set({
          cart: get().cart.filter((item) => item._id !== productId),
        });
      },

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: 'airsoft-storage',
      // Next.js uchun xavfsiz storage yuklash
      storage: createJSONStorage(() => (typeof window !== 'undefined' ? window.localStorage : null)),
      partialize: (state) => ({ cart: state.cart }),
    }
  )
);