import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_DEMO_ORDERS } from '../config/storeConfig';

const CART_STORAGE_KEY = 'packhaat_cart_v1';
const ORDERS_STORAGE_KEY = 'packhaat_demo_orders_v1';

const CartContext = createContext(null);

function safeReadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = safeReadJson(CART_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [demoOrders, setDemoOrders] = useState(() => {
    const saved = safeReadJson(ORDERS_STORAGE_KEY, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_DEMO_ORDERS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      // Only non-personal order references & product items are stored here
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(demoOrders));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [demoOrders]);

  /**
   * Add item keeping distinct variants separate by (productId + variantId)
   */
  const addItem = (productId, variantId, quantity = 1) => {
    const safeQty = Math.max(1, Number(quantity) || 1);
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + safeQty };
        return next;
      }
      return [...prev, { productId, variantId, quantity: safeQty }];
    });
  };

  const updateQuantity = (productId, variantId, quantity) => {
    const qty = Number(quantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      removeItem(productId, variantId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity: Math.floor(qty) }
          : item
      )
    );
  };

  const removeItem = (productId, variantId) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const clearCart = () => setCartItems([]);

  /**
   * Record a non-personal demo order reference for local reorder history
   */
  const recordDemoOrder = ({ zoneLabel, deliveryFee, items }) => {
    const orderNumber = `PH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    const newOrder = {
      id: orderNumber,
      dateLabel: `ডেমো অর্ডার — ${today}`,
      zoneLabel,
      statusLabel: 'ডেমো অর্ডার গৃহীত',
      deliveryFee,
      items: items.map(({ productId, variantId, quantity }) => ({
        productId,
        variantId,
        quantity,
      })),
    };
    setDemoOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const totalCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const value = {
    cartItems,
    totalCount,
    demoOrders,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    recordDemoOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
