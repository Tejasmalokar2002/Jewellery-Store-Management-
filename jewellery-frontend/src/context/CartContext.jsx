import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, variant, quantity) => {
    setCartItems((prev) => {
      const existingItem = prev.find(item => item.id === product.id && item.variant.id === variant.id);
      if (existingItem) {
        return prev.map(item => 
          (item.id === product.id && item.variant.id === variant.id) 
          ? { ...item, quantity: item.quantity + quantity } 
          : item
        );
      }
      return [...prev, { ...product, variant, quantity }];
    });
  };

  const removeFromCart = (productId, variantId) => {
    setCartItems(prev => prev.filter(item => !(item.id === productId && item.variant.id === variantId)));
  };

  const updateQuantity = (productId, variantId, quantity) => {
    setCartItems(prev => prev.map(item => 
      (item.id === productId && item.variant.id === variantId) 
      ? { ...item, quantity } 
      : item
    ));
  };

  const clearCart = () => setCartItems([]);

  const cartTotal = cartItems.reduce((total, item) => total + (item.variant.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount: cartItems.length }}>
      {children}
    </CartContext.Provider>
  );
};
