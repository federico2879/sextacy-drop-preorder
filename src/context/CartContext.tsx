import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProduct } from "@/data/products";

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}
interface CartContextType {
  items: CartItem[];
  addItem: (productId: string, size: string, quantity?: number) => void;
  setQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}
const MAX_QUANTITY = 99;
const STORAGE_KEY = "sextacy-drop02-cart";
const CartContext = createContext<CartContextType | undefined>(undefined);

function readCart(): CartItem[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(data)) return [];
    return data.filter((item): item is CartItem => {
      if (!item || typeof item.productId !== "string" || typeof item.size !== "string") return false;
      const product = getProduct(item.productId);
      return !!product && product.sizes.includes(item.size) && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= MAX_QUANTITY;
    });
  } catch { return []; }
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(readCart);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items]);

  const addItem = (productId: string, size: string, quantity = 1) => {
    const product = getProduct(productId);
    if (!product?.sizes.includes(size) || !Number.isInteger(quantity) || quantity < 1) return;
    setItems(prev => {
      const current = prev.find(item => item.productId === productId && item.size === size);
      return current
        ? prev.map(item => item === current ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + quantity) } : item)
        : [...prev, { productId, size, quantity: Math.min(MAX_QUANTITY, quantity) }];
    });
  };
  const setQuantity = (productId: string, size: string, quantity: number) => {
    if (!Number.isInteger(quantity)) return;
    setItems(prev => quantity <= 0
      ? prev.filter(item => item.productId !== productId || item.size !== size)
      : prev.map(item => item.productId === productId && item.size === size ? { ...item, quantity: Math.min(MAX_QUANTITY, quantity) } : item));
  };
  return <CartContext.Provider value={{ items, addItem, setQuantity, clearCart: () => setItems([]), itemCount: items.reduce((sum,item) => sum + item.quantity,0) }}>
    {children}
  </CartContext.Provider>;
};
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
