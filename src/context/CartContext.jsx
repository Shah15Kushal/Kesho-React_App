import { createContext, useContext, useState, useCallback, useMemo } from 'react';

// Create the CartContext
const CartContext = createContext();

// Custom hook to use the CartContext
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

// CartProvider component that wraps the app
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState(null);

  // Show a toast notification
  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  }, []);

  // Add a product to the cart
  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        // If already in cart, increase quantity by 1
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Add new item with quantity 1
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`"${product.title.substring(0, 30)}..." added to cart`);
  }, [showToast]);

  // Remove a product from the cart
  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  // Update the quantity of a product in the cart
  const updateQuantity = useCallback((productId, newQuantity) => {
    if (newQuantity < 1) {
      // If quantity is less than 1, remove the item
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }, [removeFromCart]);

  // Clear all items from the cart
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Place order
  const placeOrder = useCallback((orderDetails) => {
    setOrders((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        items: [...cartItems],
        total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) * 1.08,
        ...orderDetails
      }
    ]);
    clearCart();
    showToast('Order placed successfully!');
  }, [cartItems, clearCart, showToast]);

  // Toggle favorite
  const toggleFavorite = useCallback((product) => {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        showToast('Removed from favorites');
        return prev.filter((item) => item.id !== product.id);
      } else {
        showToast('Added to favorites!');
        return [...prev, product];
      }
    });
  }, [showToast]);

  // Calculate the total number of items in the cart
  const totalItems = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // Calculate the total price of items in the cart
  const totalPrice = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  // The value provided to the context consumers
  const value = useMemo(() => ({
    cartItems,
    favorites,
    orders,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    placeOrder,
    toggleFavorite,
    totalItems,
    totalPrice,
    toast,
  }), [cartItems, favorites, orders, addToCart, removeFromCart, updateQuantity, clearCart, placeOrder, toggleFavorite, totalItems, totalPrice, toast]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
