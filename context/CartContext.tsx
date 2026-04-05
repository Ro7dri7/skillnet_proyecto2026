"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Definimos el tipo de producto
export type Product = {
  id: string | number;
  title: string;
  price: string; // Formato "$ 99.99"
  img: string;
  author?: string;
};

type CartContextType = {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string | number) => void;
  isInCart: (id: string | number) => boolean;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Product[]>([]);

  // Recuperar carrito al cargar
  useEffect(() => {
    const saved = localStorage.getItem("skillnet_cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  // Guardar carrito al cambiar
  useEffect(() => {
    localStorage.setItem("skillnet_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    if (!isInCart(product.id)) {
      setCart((prev) => [...prev, product]);
    }
  };

  const removeFromCart = (id: string | number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const isInCart = (id: string | number) => {
    return cart.some((item) => item.id === id);
  };

  // Calcular total numérico
  const totalPrice = cart.reduce((acc, item) => {
    // Limpiamos el string de precio para obtener el número (quita "US$", espacios, etc)
    const priceNumber = parseFloat(item.price.replace(/[^0-9.]/g, ""));
    return acc + (isNaN(priceNumber) ? 0 : priceNumber);
  }, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, isInCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}