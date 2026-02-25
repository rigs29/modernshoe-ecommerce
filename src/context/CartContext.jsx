import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'shoe_app_cart';
const SAVED_ITEMS_KEY = 'shoe_app_saved_items';
const PROMO_KEY = 'shoe_app_promo';

// Helper functions for localStorage
const getFromStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving to storage:', e);
  }
};

const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('Error removing from storage:', e);
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [promoCode, setPromoCode] = useState(null);
  const [discount, setDiscount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = getFromStorage(STORAGE_KEY, []);
    const savedPromo = getFromStorage(PROMO_KEY, null);
    const savedSavedItems = getFromStorage(SAVED_ITEMS_KEY, []);
    
    setCartItems(savedCart);
    setSavedItems(savedSavedItems);
    
    if (savedPromo) {
      setPromoCode(savedPromo.code || null);
      setDiscount(savedPromo.discount || 0);
    }
    
    setIsLoaded(true);
  }, []);

  // Save cart to localStorage whenever cartItems changes
  useEffect(() => {
    if (isLoaded) {
      setToStorage(STORAGE_KEY, cartItems);
    }
  }, [cartItems, isLoaded]);

  // Save saved items to localStorage
  useEffect(() => {
    if (isLoaded) {
      setToStorage(SAVED_ITEMS_KEY, savedItems);
    }
  }, [savedItems, isLoaded]);

  // Save promo to localStorage
  useEffect(() => {
    if (isLoaded) {
      if (promoCode) {
        setToStorage(PROMO_KEY, { code: promoCode, discount });
      } else {
        removeFromStorage(PROMO_KEY);
      }
    }
  }, [promoCode, discount, isLoaded]);

  const addToCart = useCallback((product, size = 'M', quantity = 1) => {
    setCartItems(prevItems => {
      const existingIndex = prevItems.findIndex(
        item => item.id === product.id && item.size === size
      );
      
      if (existingIndex >= 0) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(updated[existingIndex].quantity + quantity, 10)
        };
        return updated;
      }
      
      return [...prevItems, { 
        id: product.id, 
        name: product.name, 
        image: product.image, 
        price: product.price, 
        size, 
        quantity 
      }];
    });
  }, []);

  const removeFromCart = useCallback((id, size) => {
    setCartItems(prevItems => 
      prevItems.filter(item => !(item.id === id && item.size === size))
    );
  }, []);

  const updateQuantity = useCallback((id, size, newQuantity) => {
    if (newQuantity < 1 || newQuantity > 10) return;
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id && item.size === size
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }, []);

  const saveForLater = useCallback((item) => {
    setCartItems(prevItems => 
      prevItems.filter(i => !(i.id === item.id && i.size === item.size))
    );
    setSavedItems(prev => [...prev, item]);
  }, []);

  const moveToCart = useCallback((item) => {
    setSavedItems(prev => 
      prev.filter(i => !(i.id === item.id && i.size === item.size))
    );
    addToCart(item, item.size, item.quantity);
  }, [addToCart]);

  const applyPromoCode = useCallback((code) => {
    const promoCodes = {
      'SAVE10': 10,
      'SAVE20': 20,
      'FLAT500': 500,
      'FIRSTUSER': 15
    };
    
    const upperCode = code.toUpperCase().trim();
    if (promoCodes[upperCode]) {
      setPromoCode(upperCode);
      setDiscount(promoCodes[upperCode]);
      return { success: true, discount: promoCodes[upperCode] };
    }
    return { success: false, message: 'Invalid promo code' };
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    setDiscount(0);
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setPromoCode(null);
    setDiscount(0);
  }, []);

  // Calculations
  const getSubtotal = useCallback(() => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cartItems]);

  const getDiscountAmount = useCallback(() => {
    return Math.round(getSubtotal() * discount / 100);
  }, [getSubtotal, discount]);

  const getShipping = useCallback(() => {
    const subtotal = getSubtotal();
    if (subtotal > 2000) return 0;
    if (subtotal > 1000) return 99;
    return 149;
  }, [getSubtotal]);

  const getTax = useCallback(() => {
    return Math.round(getSubtotal() * 0.12);
  }, [getSubtotal]);

  const getTotal = useCallback(() => {
    return getSubtotal() - getDiscountAmount() + getShipping() + getTax();
  }, [getSubtotal, getDiscountAmount, getShipping, getTax]);

  const getFreeShippingProgress = useCallback(() => {
    const subtotal = getSubtotal();
    const goal = 2000;
    return Math.min((subtotal / goal) * 100, 100);
  }, [getSubtotal]);

  const getFreeShippingAmount = useCallback(() => {
    return Math.max(2000 - getSubtotal(), 0);
  }, [getSubtotal]);

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      savedItems,
      promoCode,
      discount,
      isLoaded,
      cartItemCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      saveForLater,
      moveToCart,
      applyPromoCode,
      removePromoCode,
      clearCart,
      getSubtotal,
      getDiscountAmount,
      getShipping,
      getTax,
      getTotal,
      getFreeShippingProgress,
      getFreeShippingAmount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
