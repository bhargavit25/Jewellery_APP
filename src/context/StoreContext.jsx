import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_PRODUCTS } from '../data/products';
import { INITIAL_ORDERS, DEMO_CUSTOMERS_COUNT } from '../data/mockOrders';
import { generateOrderId, getTodayLabel } from '../utils/format';
import { useToast } from './ToastContext';

const STORAGE_KEYS = {
  CART: 'aurelia_cart_v1',
  WISHLIST: 'aurelia_wishlist_v1',
  PRODUCTS: 'aurelia_products_v1',
  ORDERS: 'aurelia_orders_v1',
  USER: 'aurelia_user_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const { showToast } = useToast();

  // Products hydrated cleanly with image references restored from INITIAL_PRODUCTS where needed
  const [products, setProducts] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.PRODUCTS, null);
    if (!Array.isArray(saved) || saved.length === 0) return INITIAL_PRODUCTS;
    const baseById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));
    return saved.map((item) => {
      const base = baseById.get(item.id);
      return base
        ? { ...item, image: item.image || base.image, gallery: base.gallery }
        : { ...item, image: item.image || INITIAL_PRODUCTS[0].image, gallery: item.gallery || [item.image || INITIAL_PRODUCTS[0].image] };
    });
  });

  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.WISHLIST, []));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS));
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    // Keep image metadata clean in storage
    const serializable = products.map(({ gallery, ...rest }) => rest);
    writeStorage(STORAGE_KEYS.PRODUCTS, serializable);
  }, [products]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USER, user);
  }, [user]);

  const productMap = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const cartItems = useMemo(
    () =>
      cart
        .map((entry) => {
          const product = productMap.get(entry.productId);
          return product ? { ...entry, product } : null;
        })
        .filter(Boolean),
    [cart, productMap]
  );

  const wishlistItems = useMemo(
    () => wishlist.map((id) => productMap.get(id)).filter(Boolean),
    [wishlist, productMap]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cartItems]
  );

  const shippingFee = cartSubtotal === 0 || cartSubtotal >= 25000 ? 0 : 450;
  const cartTotal = cartSubtotal + shippingFee;

  const isInWishlist = useCallback((productId) => wishlist.includes(productId), [wishlist]);

  const addToCart = useCallback(
    (productId, quantity = 1) => {
      const product = productMap.get(productId);
      if (!product) return;
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
              : item
          );
        }
        return [...prev, { productId, quantity }];
      });
      showToast(`${product.name} added to your bag`, 'success');
    },
    [productMap, showToast]
  );

  const updateCartQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(20, quantity) } : item
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (productId) => {
      const product = productMap.get(productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) showToast(`Removed ${product.name} from bag`, 'info');
    },
    [productMap, showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      const product = productMap.get(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed ${product.name} from wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved ${product.name} to wishlist`, 'success');
        return [...prev, productId];
      });
    },
    [productMap, showToast]
  );

  const removeFromWishlist = useCallback(
    (productId) => {
      const product = productMap.get(productId);
      setWishlist((prev) => prev.filter((id) => id !== productId));
      if (product) showToast(`Removed ${product.name} from wishlist`, 'info');
    },
    [productMap, showToast]
  );

  const placeOrder = useCallback(
    (customerInfo) => {
      const itemsSummary = cartItems.map((i) => `${i.product.name} (×${i.quantity})`).join(', ');
      const newOrder = {
        id: generateOrderId(),
        customer: customerInfo.fullName,
        email: customerInfo.email,
        phone: customerInfo.phone,
        address: `${customerInfo.address}, ${customerInfo.city} - ${customerInfo.pincode}`,
        date: getTodayLabel(),
        itemsCount: cartCount,
        itemsSummary,
        total: cartTotal,
        status: 'Pending',
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${newOrder.id} placed successfully (demo)`, 'success');
      return newOrder;
    },
    [cartItems, cartCount, cartTotal, showToast]
  );

  // Admin Demo Product Management
  const addProduct = useCallback(
    (newProd) => {
      const id = `aur-${Date.now().toString().slice(-5)}`;
      const fallbackImg = INITIAL_PRODUCTS[0].image;
      const product = {
        id,
        name: newProd.name,
        category: newProd.category,
        tags: [newProd.category],
        price: Number(newProd.price) || 0,
        originalPrice: newProd.originalPrice ? Number(newProd.originalPrice) : null,
        image: newProd.image || fallbackImg,
        gallery: [newProd.image || fallbackImg],
        rating: 4.9,
        reviewCount: 1,
        popularity: 85,
        stock: Number(newProd.stock) || 5,
        badge: newProd.badge || 'New Arrival',
        isBestSeller: false,
        isNewArrival: true,
        material: newProd.material || '22K Hallmarked Gold',
        type: newProd.type || 'Fine Jewellery',
        purity: newProd.purity || '22K (916)',
        weight: newProd.weight || '7.5 g',
        size: newProd.size || 'Standard',
        description:
          newProd.description ||
          'Handcrafted heirloom jewellery piece created in our serene luxury atelier.',
      };
      setProducts((prev) => [product, ...prev]);
      showToast(`Added "${product.name}" to catalog`, 'success');
      return product;
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (id, updates) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                ...updates,
                price: Number(updates.price ?? p.price),
                originalPrice: updates.originalPrice ? Number(updates.originalPrice) : null,
                stock: Number(updates.stock ?? p.stock),
              }
            : p
        )
      );
      showToast('Product updated successfully', 'success');
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (id) => {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setCart((prev) => prev.filter((c) => c.productId !== id));
      setWishlist((prev) => prev.filter((w) => w !== id));
      showToast('Product removed from demo catalog', 'info');
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
      showToast(`Order ${orderId} marked as ${status}`, 'success');
    },
    [showToast]
  );

  const loginDemo = useCallback(
    (userData) => {
      setUser(userData);
      showToast(`Welcome back, ${userData.name}`, 'success');
    },
    [showToast]
  );

  const logoutDemo = useCallback(() => {
    setUser(null);
    showToast('Signed out of demo session', 'info');
  }, [showToast]);

  const value = {
    products,
    cartItems,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    wishlist,
    wishlistItems,
    orders,
    customersCount: DEMO_CUSTOMERS_COUNT + Math.max(0, orders.length - INITIAL_ORDERS.length),
    user,
    quickViewProduct,
    setQuickViewProduct,
    isInWishlist,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    removeFromWishlist,
    placeOrder,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    loginDemo,
    logoutDemo,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
