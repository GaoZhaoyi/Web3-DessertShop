"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { CartItem, Product } from "@/types/store";

type CartContextValue = {
  items: CartItem[];
  totalQuantity: number;
  subtotalHKD: number;
  subtotalCNY: number;
  addItem: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CART_STORAGE_KEY = "sweetchain-cart";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CART_STORAGE_KEY);

      if (stored) {
        setItems(JSON.parse(stored) as CartItem[]);
      }
    } catch {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [hasHydrated, items]);

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalHKD = items.reduce(
    (sum, item) => sum + item.priceHKD * item.quantity,
    0
  );
  const subtotalCNY = items.reduce(
    (sum, item) => sum + item.priceCNY * item.quantity,
    0
  );

  const value: CartContextValue = {
    items,
    totalQuantity,
    subtotalHKD,
    subtotalCNY,
    addItem(product) {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id);

        if (existing) {
          return current.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }

        return [
          ...current,
          {
            id: product.id,
            name: product.name,
            image: product.image,
            priceHKD: product.priceHKD,
            priceCNY: product.priceCNY,
            quantity: 1,
          },
        ];
      });
    },
    updateQuantity(productId, quantity) {
      setItems((current) =>
        current
          .map((item) =>
            item.id === productId
              ? { ...item, quantity: Math.max(quantity, 0) }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    removeItem(productId) {
      setItems((current) => current.filter((item) => item.id !== productId));
    },
    clearCart() {
      setItems([]);
    },
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
