import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AppUser,
  CartItem,
  Order,
  OrderStatus,
  Product,
  SellerGarden,
  UserLocation,
  UserRole,
} from '../types';
import {
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SELLERS,
  PRESET_LOCATIONS,
} from '../data/mockData';
import { evaluateDeliveryEligibility } from '../services/distanceService';

interface AppContextType {
  currentUser: AppUser | null;
  currentRole: UserRole;
  currentLocation: UserLocation;
  allLocations: UserLocation[];
  sellers: SellerGarden[];
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  toastMessage: string | null;
  notifications: AppNotification[];

  // Actions
  setCurrentLocation: (location: UserLocation) => void;
  setCustomLocation: (name: string, city: string, pincode: string) => void;
  setRole: (role: UserRole) => void;
  login: (role: UserRole, name?: string, email?: string, phone?: string) => void;
  logout: () => void;
  updateUserProfile: (updates: Partial<AppUser>) => void;
  
  // Cart Actions
  addToCart: (product: Product, quantity?: number) => { success: boolean; message: string };
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;

  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Product Actions (Seller & Admin)
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getSellerById: (sellerId: string) => SellerGarden | undefined;
  updateSeller: (sellerId: string, updates: Partial<SellerGarden>) => void;

  // Order Actions
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt'>) => string;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Toast
  showToast: (msg: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  USER: 'greengrow_user_v1',
  LOCATION: 'greengrow_location_v1',
  CART: 'greengrow_cart_v1',
  WISHLIST: 'greengrow_wishlist_v1',
  PRODUCTS: 'greengrow_products_v1',
  SELLERS: 'greengrow_sellers_v1',
  ORDERS: 'greengrow_orders_v1',
  NOTIFICATIONS: 'greengrow_notifications_v1',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Current user & role
  const [currentUser, setCurrentUser] = useState<AppUser | null>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
      if (saved) {
        const parsedUser = JSON.parse(saved) as AppUser;
        if (parsedUser.id && parsedUser.id !== 'cust-demo') return parsedUser;
        localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
      }
    } catch {
      // ignore
    }
    return null;
  });

  const [currentRole, setCurrentRole] = useState<UserRole>(currentUser?.role || 'customer');

  // Customer selected location
  const [currentLocation, setCurrentLocationState] = useState<UserLocation>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.LOCATION);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return PRESET_LOCATIONS[0]; // Anna Nagar, Madurai
  });

  // Sellers
  const [sellers, setSellers] = useState<SellerGarden[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.SELLERS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_SELLERS;
  });

  // Products
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.PRODUCTS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_PRODUCTS;
  });

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CART);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.WISHLIST);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.ORDERS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_ORDERS;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.NOTIFICATIONS);
      return saved ? JSON.parse(saved) as AppNotification[] : [];
    } catch {
      return [];
    }
  });

  // Sync to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(currentUser));
      setCurrentRole(currentUser.role);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.LOCATION, JSON.stringify(currentLocation));
  }, [currentLocation]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SELLERS, JSON.stringify(sellers));
  }, [sellers]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const markNotificationRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((notification) => notification.id === notificationId ? { ...notification, read: true } : notification));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })));
  };

  const setCurrentLocation = (loc: UserLocation) => {
    setCurrentLocationState(loc);
    showToast(`Location set to ${loc.name}`);
  };

  const setCustomLocation = (name: string, city: string, pincode: string) => {
    // Generate simulated coordinates around city center
    let lat = 9.9252;
    let lng = 78.1407;
    const lowerCity = city.toLowerCase();
    if (lowerCity.includes('chennai')) {
      lat = 13.0827;
      lng = 80.2707;
    } else if (lowerCity.includes('bengaluru') || lowerCity.includes('bangalore')) {
      lat = 12.9716;
      lng = 77.5946;
    } else if (lowerCity.includes('coimbatore')) {
      lat = 11.0168;
      lng = 76.9558;
    } else if (lowerCity.includes('hyderabad')) {
      lat = 17.3850;
      lng = 78.4867;
    }

    const customLoc: UserLocation = {
      id: `loc-custom-${Date.now()}`,
      name: `${name}, ${city}`,
      city,
      state: 'India',
      pincode,
      lat,
      lng,
    };
    setCurrentLocationState(customLoc);
    showToast(`Delivering to ${name}, ${city}`);
  };

  const setRole = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'customer') {
      setCurrentUser({
        id: 'cust-demo',
        name: 'Sathish Kumar',
        email: 'sathish050405@gmail.com',
        role: 'customer',
        city: currentLocation.city,
        pincode: currentLocation.pincode,
      });
      showToast('Switched to Customer View');
    } else if (role === 'seller') {
      // Connect to Meenakshi Terrace Greens by default
      const defaultSeller = sellers[0];
      setCurrentUser({
        id: 'seller-user-1',
        name: defaultSeller.ownerName,
        email: defaultSeller.email,
        role: 'seller',
        phone: defaultSeller.phone,
        city: defaultSeller.city,
        pincode: defaultSeller.pincode,
        sellerGardenId: defaultSeller.id,
      });
      showToast('Switched to Seller Dashboard (Meenakshi Terrace Greens)');
    } else if (role === 'admin') {
      setCurrentUser({
        id: 'admin-1',
        name: 'GreenGrow Admin',
        email: 'admin@greengrow.org',
        role: 'admin',
      });
      showToast('Switched to Platform Admin Portal');
    }
  };

  const login = (role: UserRole, name?: string, email?: string, phone?: string) => {
    if (role === 'seller') {
      const seller = sellers[0];
      setCurrentUser({
        id: 'seller-user-1',
        name: name || seller.ownerName,
        email: email || seller.email,
        role: 'seller',
        phone: seller.phone,
        city: seller.city,
        pincode: seller.pincode,
        sellerGardenId: seller.id,
      });
    } else if (role === 'admin') {
      setCurrentUser({
        id: 'admin-1',
        name: name || 'Marketplace Administrator',
        email: email || 'admin@greengrow.org',
        role: 'admin',
      });
    } else {
      setCurrentUser({
        id: `cust-${Date.now()}`,
        name: name || 'GreenGrow Customer',
        email: email || '',
        role: 'customer',
        phone: phone || '',
        city: currentLocation.city,
        pincode: currentLocation.pincode,
      });
    }
    setCurrentRole(role);
    showToast(`Signed in as ${name || role.toUpperCase()}`);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
    setCurrentRole('customer');
    showToast('Signed out of GreenGrow');
  };

  const updateUserProfile = (updates: Partial<AppUser>) => {
    setCurrentUser((prev) => {
      if (!prev) return prev;
      return { ...prev, ...updates };
    });
    showToast('Profile details saved successfully');
  };

  const getSellerById = (sellerId: string): SellerGarden | undefined => {
    return sellers.find((s) => s.id === sellerId);
  };

  // Cart operations with 30 KM radius check notice
  const addToCart = (product: Product, quantity = 1) => {
    const seller = getSellerById(product.sellerId);
    if (!seller) {
      return { success: false, message: 'Seller information unavailable' };
    }

    // Check delivery eligibility against customer's active location
    const eligibility = evaluateDeliveryEligibility(
      currentLocation.lat,
      currentLocation.lng,
      seller.lat,
      seller.lng,
      seller.deliveryRadiusKm
    );

    // If outside 30 km and seller doesn't allow pickup, reject
    if (!eligibility.isDeliveryAvailable && !seller.allowsPickup) {
      showToast(`Cannot order: ${product.sellerName} is ${eligibility.distanceKm} KM away (over limit).`);
      return {
        success: false,
        message: `Delivery unavailable (${eligibility.distanceKm} KM away). Seller does not offer local pickup.`,
      };
    }

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity, seller }];
    });

    if (!eligibility.isDeliveryAvailable && seller.allowsPickup) {
      showToast(`Added! Delivery unavailable (${eligibility.distanceKm} KM), but Local Pickup is available.`);
    } else {
      showToast(`Added ${product.name} to cart`);
    }

    return { success: true, message: 'Added to cart' };
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to wishlist');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Product CRUD
  const addProduct = (prodData: Omit<Product, 'id'>) => {
    const newProd: Product = {
      ...prodData,
      id: `prod-${Date.now()}`,
    };
    setProducts((prev) => [newProd, ...prev]);
    showToast(`Added product "${newProd.name}"`);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((prod) => (prod.id === id ? { ...prod, ...updates } : prod))
    );
    showToast('Product updated successfully');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product listing removed');
  };

  const updateSeller = (sellerId: string, updates: Partial<SellerGarden>) => {
    setSellers((prev) =>
      prev.map((s) => (s.id === sellerId ? { ...s, ...updates } : s))
    );
    showToast('Terrace Garden settings updated');
  };

  // Orders
  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt'>): string => {
    const newOrderId = `GG-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      ...orderData,
      id: newOrderId,
      createdAt: new Date().toISOString(),
      estimatedDeliveryTime: orderData.fulfillmentType === 'Delivery' ? 'Today in 2-3 hours' : 'Ready within 1 hour',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setNotifications((prev) => [{
      id: `notification-${newOrderId}`,
      title: 'Order confirmed',
      message: `Your order ${newOrderId} has been placed successfully.`,
      createdAt: newOrder.createdAt,
      read: false,
    }, ...prev]);
    clearCart();
    return newOrderId;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
    setNotifications((prev) => [{
      id: `notification-${orderId}-${Date.now()}`,
      title: 'Order update',
      message: `Order ${orderId}: ${status}.`,
      createdAt: new Date().toISOString(),
      read: false,
    }, ...prev]);
    showToast(`Order #${orderId} status updated to ${status}`);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        currentLocation,
        allLocations: PRESET_LOCATIONS,
        sellers,
        products,
        cart,
        wishlist,
        orders,
        toastMessage,
        notifications,
        setCurrentLocation,
        setCustomLocation,
        setRole,
        login,
        logout,
        updateUserProfile,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        toggleWishlist,
        isInWishlist,
        addProduct,
        updateProduct,
        deleteProduct,
        getSellerById,
        updateSeller,
        createOrder,
        updateOrderStatus,
        showToast,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
