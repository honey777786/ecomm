// context/CartContext.js
import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = typeof window !== "undefined" ? localStorage.getItem("cart") : null;
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  function addToCart(product) {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id);
      if (found) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + (product.qty || 1) } : p);
      }
      return [...prev, { ...product, qty: product.qty || 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart(prev => prev.filter(p => p.id !== productId));
  }

  function updateQty(productId, qty) {
    setCart(prev => prev.map(p => p.id === productId ? { ...p, qty } : p));
  }

  function clearCart() {
    setCart([]);
  }

  const total = cart.reduce((s, p) => s + (p.price || 0) * (p.qty || 1), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}
