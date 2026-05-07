import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
  id: string;
  name: string;
  nameKa: string;
  nameRu: string;
  brand: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  badge?: 'new' | 'sale' | 'popular';
  inStock: boolean;
  stockCount: number;
  barcode: string;
  sku: string;
  specs: Record<string, string>;
  descriptionKa: string;
  descriptionEn: string;
  descriptionRu: string;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
  itemCount: () => number;
}

interface ThemeStore {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

interface LanguageStore {
  language: 'ka' | 'en' | 'ru';
  setLanguage: (lang: 'ka' | 'en' | 'ru') => void;
}

interface UIStore {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        const items = get().items;
        const existing = items.find(i => i.product.id === product.id);
        if (existing) {
          set({ items: items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) });
        } else {
          set({ items: [...items, { product, quantity: 1 }] });
        }
      },
      removeItem: (id) => set({ items: get().items.filter(i => i.product.id !== id) }),
      updateQuantity: (id, qty) => {
        if (qty <= 0) {
          set({ items: get().items.filter(i => i.product.id !== id) });
        } else {
          set({ items: get().items.map(i => i.product.id === id ? { ...i, quantity: qty } : i) });
        }
      },
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'marte-cart' }
  )
);

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => {
        set({ theme });
        const root = document.documentElement;
        if (theme === 'dark') root.classList.add('dark');
        else if (theme === 'light') root.classList.remove('dark');
        else {
          const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          isDark ? root.classList.add('dark') : root.classList.remove('dark');
        }
      },
    }),
    { name: 'marte-theme' }
  )
);

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      language: 'ka',
      setLanguage: (lang) => set({ language: lang }),
    }),
    { name: 'marte-lang' }
  )
);

export const useUIStore = create<UIStore>((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  setCartOpen: (open) => set({ cartOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setMenuOpen: (open) => set({ menuOpen: open }),
}));
