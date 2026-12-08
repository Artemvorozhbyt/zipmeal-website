import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { MenuItem } from "../data/mockData";

export interface CartItem extends MenuItem {
  quantity: number;
  customizations?: {
    size?: string;
    extras?: string[];
    notes?: string;
  };
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem, customizations?: CartItem['customizations']) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('zipMealCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('zipMealCart', JSON.stringify(items));
  }, [items]);

  const addItem = (item: MenuItem, customizations?: CartItem['customizations']) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id &&
        JSON.stringify(i.customizations) === JSON.stringify(customizations));

      if (existing) {
        return prev.map(i =>
          i === existing
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1, customizations }];
    });
  };

  const removeItem = (itemId: string) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    setItems(prev => prev.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
