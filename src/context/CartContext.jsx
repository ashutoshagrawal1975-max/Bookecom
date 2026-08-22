import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../api.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated, token } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [wishlist, setWishlist] = useState({ books: [] });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message) => {
    setToast(message);
    window.clearTimeout(notify._t);
    notify._t = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [] });
      return;
    }
    try {
      const res = await api.getCart();
      setCart(res.cart || { items: [] });
    } catch {
      setCart({ items: [] });
    }
  }, [isAuthenticated, token]);

  const refreshWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist({ books: [] });
      return;
    }
    try {
      const res = await api.getWishlist();
      setWishlist(res.wishlist || { books: [] });
    } catch {
      setWishlist({ books: [] });
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    // Clear immediately so a brief flash of the previous account's
    // cart/wishlist never shows while the new fetch is in flight.
    setCart({ items: [] });
    setWishlist({ books: [] });
    refreshCart();
    refreshWishlist();
  }, [refreshCart, refreshWishlist]);

  async function addToCart(bookId, quantity = 1) {
    if (!isAuthenticated) {
      notify('Please sign in to add items to your cart');
      return { requiresAuth: true };
    }
    setLoading(true);
    try {
      const res = await api.addToCart(bookId, quantity);
      setCart(res.cart);
      notify('Added to cart');
    } catch (err) {
      notify(err.message || 'Could not add to cart');
    } finally {
      setLoading(false);
    }
  }

  async function updateQuantity(bookId, quantity) {
    if (quantity < 1) return removeFromCart(bookId);
    try {
      const res = await api.updateCartItem(bookId, quantity);
      setCart(res.cart);
    } catch (err) {
      notify(err.message || 'Could not update quantity');
    }
  }

  async function removeFromCart(bookId) {
    try {
      const res = await api.removeCartItem(bookId);
      setCart(res.cart);
      notify('Removed from cart');
    } catch (err) {
      notify(err.message || 'Could not remove item');
    }
  }

  async function clearCart() {
    try {
      await api.clearCart();
      setCart({ items: [] });
    } catch {
      // ignore
    }
  }

  async function toggleWishlist(bookId) {
    if (!isAuthenticated) {
      notify('Please sign in to use your wishlist');
      return { requiresAuth: true };
    }
    const inList = wishlist.books?.some((b) => b._id === bookId);
    try {
      if (inList) {
        const res = await api.removeFromWishlist(bookId);
        setWishlist(res.wishlist);
        notify('Removed from wishlist');
      } else {
        const res = await api.addToWishlist(bookId);
        setWishlist(res.wishlist);
        notify('Added to wishlist');
      }
    } catch (err) {
      notify(err.message || 'Could not update wishlist');
    }
  }

  const itemCount = (cart.items || []).reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = (cart.items || []).reduce(
    (sum, item) => sum + (item.book?.price || 0) * item.quantity,
    0
  );

  const value = {
    cart,
    wishlist,
    itemCount,
    subtotal,
    loading,
    toast,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    refreshCart,
    refreshWishlist,
    notify,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
