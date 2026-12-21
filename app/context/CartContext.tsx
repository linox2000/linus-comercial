"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import type { Product } from "@/lib/products/types";

// Representa um produto dentro do carrinho
type CartItem = {
  product: Product;
  quantity: number;
};

// Define as operações disponíveis no carrinho
type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  totalItems: number;
  totalPrice: number;
  clearCart: () => void;
};

// Cria o contexto
const CartContext = createContext<CartContextType | undefined>(undefined);

// Componente responsável por disponibilizar o carrinho
export function CartProvider({ children }: { children: ReactNode }) {

  const [items, setItems] = useState<CartItem[]>([]);
const [isLoaded, setIsLoaded] = useState(false);

useEffect(() => {
  const savedCart = localStorage.getItem("linus-cart");

  if (savedCart) {
    try {
      setItems(JSON.parse(savedCart));
    } catch {
      localStorage.removeItem("linus-cart");
    }
  }

  setIsLoaded(true);
}, []);


useEffect(() => {
  if (!isLoaded) return;

  localStorage.setItem(
    "linus-cart",
    JSON.stringify(items)
  );
}, [items, isLoaded]);


  function addToCart(product: Product) {
    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          product,
          quantity: 1,
        },
      ];
    });
  }

  function removeFromCart(productId: number) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.product.id !== productId),
    );
  }

  function updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      ),
    );
  }
  function clearCart() {
  setItems([]);
}

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = items.reduce(
    (total, item) => total + (item.product.price ?? 0) * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalItems,
        totalPrice,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Hook para aceder ao carrinho
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart deve ser utilizado dentro de CartProvider");
  }

  return context;
}
