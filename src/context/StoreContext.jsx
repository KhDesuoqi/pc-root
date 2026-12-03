import { createContext, useContext, useEffect, useState } from 'react';

const StoreContext = createContext(null);

const DEFAULT_USER = {
  name: 'Alex Morgan',
  email: 'alex.morgan@pcroot.dev',
  phone: '+965 5550 1234',
  address: 'Block 4, Innovation Street, Kuwait City',
  memberSince: 'March 2025',
  tier: 'Root Plus Member',
};

const INITIAL_ORDERS = [
  {
    id: 'PCR-2026-1042',
    date: 'Nov 18, 2026',
    status: 'Delivered',
    total: 208,
    items: [
      { id: 'acc-01', name: 'KeyRoot 75 Mechanical Keyboard', price: 129, quantity: 1 },
      { id: 'acc-02', name: 'GlidePro Ergonomic Mouse', price: 79, quantity: 1 },
    ],
  },
];

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => loadFromStorage('pcroot_cart', []));
  const [wishlist, setWishlist] = useState(() =>
    loadFromStorage('pcroot_wishlist', ['lap-01', 'mon-01'])
  );
  const [user, setUser] = useState(() => loadFromStorage('pcroot_user', DEFAULT_USER));
  const [orders, setOrders] = useState(() =>
    loadFromStorage('pcroot_orders', INITIAL_ORDERS)
  );
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('pcroot_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('pcroot_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('pcroot_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('pcroot_orders', JSON.stringify(orders));
  }, [orders]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__pcrootToastTimer);
    window.__pcrootToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          category: product.category,
          price: product.price,
          stock: product.stock,
          quantity,
        },
      ];
    });
    showToast(`Added "${product.name}" to your cart.`);
  };

  const updateCartQuantity = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== productId) return item;
          const nextQty = item.quantity + delta;
          if (nextQty <= 0) return null;
          return { ...item, quantity: Math.min(nextQty, item.stock || 99) };
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
    showToast('Removed item from cart.');
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId, productName) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`Removed "${productName}" from wishlist.`);
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved "${productName}" to wishlist.`);
      return [...prev, productId];
    });
  };

  const updateUserProfile = (updatedFields) => {
    setUser((prev) => ({ ...prev, ...updatedFields }));
    showToast('Account profile updated.');
  };

  const placeOrder = ({ subtotal, discount, shipping, total }) => {
    if (cart.length === 0) return null;

    const newOrder = {
      id: `PCR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Processing',
      subtotal,
      discount,
      shipping,
      total,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    showToast(`Order ${newOrder.id} placed successfully!`);
    return newOrder;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        wishlist,
        user,
        orders,
        toast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        updateUserProfile,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
