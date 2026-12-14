import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export interface CartEntry {
  key: string;
  id: string;
  backendProductId?: string;
  name: string;
  image: string;
  isVeg: boolean;
  portionLabel: string;
  portionKey?: 'half' | 'full' | 'single';
  styleLabel?: string;
  unitPrice: number;
  quantity: number;
  isCombo?: boolean;
}

interface AddToCartPayload {
  id: string;
  backendProductId?: string;
  name: string;
  image: string;
  isVeg: boolean;
  portionLabel: string;
  portionKey?: 'half' | 'full' | 'single';
  styleLabel?: string;
  unitPrice: number;
  quantity?: number;
  isCombo?: boolean;
}

interface CartContextValue {
  items: CartEntry[];
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (payload: AddToCartPayload) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'bawaal_food_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = (payload: AddToCartPayload) => {
    const qty = payload.quantity ?? 1;
    const key = `${payload.id}__${payload.portionLabel}__${payload.styleLabel ?? 'std'}`;
    setItems((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + qty } : entry
        );
      }
      return [
        ...prev,
        {
          key,
          id: payload.id,
          backendProductId: payload.backendProductId,
          name: payload.name,
          image: payload.image,
          isVeg: payload.isVeg,
          portionLabel: payload.portionLabel,
          portionKey: payload.portionKey,
          styleLabel: payload.styleLabel,
          unitPrice: payload.unitPrice,
          quantity: qty,
          isCombo: payload.isCombo,
        },
      ];
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((entry) => entry.key !== key));
  };

  const clearCart = () => setItems([]);

  const { totalItems, totalPrice } = useMemo(() => {
    return items.reduce(
      (acc, entry) => {
        acc.totalItems += entry.quantity;
        acc.totalPrice += entry.unitPrice * entry.quantity;
        return acc;
      },
      { totalItems: 0, totalPrice: 0 }
    );
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
