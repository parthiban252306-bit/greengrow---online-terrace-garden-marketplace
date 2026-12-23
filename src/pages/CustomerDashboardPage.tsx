import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Menu,
  Sprout,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Heart,
  User,
  LogIn,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LocationModal } from '../components/shared/LocationModal';
import { CustomerSidebar } from '../components/customer/CustomerSidebar';
import { OverviewSection } from '../components/customer/OverviewSection';
import { BrowseProductsSection } from '../components/customer/BrowseProductsSection';
import { OrdersSection } from '../components/customer/OrdersSection';
import { CartSection } from '../components/customer/CartSection';
import { WishlistSection } from '../components/customer/WishlistSection';
import { ProfileSection } from '../components/customer/ProfileSection';
import { CustomerTab, getNormalizedOrderStage } from '../components/customer/dashboardTypes';

const VALID_TABS: CustomerTab[] = [
  'overview',
  'browse',
  'orders',
  'cart',
  'wishlist',
  'profile',
];

const MOBILE_TABS: {
  id: CustomerTab;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'browse', label: 'Browse', icon: Sprout },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'cart', label: 'Cart', icon: ShoppingBag },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
];

export const CustomerDashboardPage: React.FC = () => {
  const {
    currentUser,
    currentRole,
    currentLocation,
    orders,
    products,
    cartItemCount,
    cartTotal,
    wishlist,
    addToCart,
    setRole,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') as CustomerTab | null;
  const initialTab: CustomerTab =
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : 'overview';

  const [activeTab, setActiveTab] = useState<CustomerTab>(initialTab);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsHydrating(false), 180);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (tabParam && VALID_TABS.includes(tabParam) && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
  }, [tabParam, activeTab]);

  const handleSelectTab = (tab: CustomerTab) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  // Filter customer orders (supports active logged-in customer + demo/guest orders in local session)
  const customerOrders = useMemo(() => {
    if (!currentUser) return [];
    return orders.filter(
      (o) =>
        o.customerId === currentUser.id ||
        o.customerId === 'cust-demo' ||
        o.customerId === 'cust-guest'
    );
  }, [orders, currentUser]);

  const pendingOrdersCount = useMemo(
    () =>
      customerOrders.filter((o) => {
        const stage = getNormalizedOrderStage(o.status);
        return stage === 'Pending' || stage === 'Confirmed' || stage === 'Shipped';
      }).length,
    [customerOrders]
  );

  const handleSelectOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    handleSelectTab('orders');
  };

  // Signed-out fallback state
  if (!currentUser) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-sm text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto">
            <LogIn className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-stone-900 font-display">
              Sign in to View Your Dashboard
            </h1>
            <p className="text-xs text-stone-500 leading-relaxed">
              Access your garden orders, saved wishlist, cart, and delivery profile in one place.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
            <Link
              to="/auth"
              className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl transition-colors"
            >
              Sign In / Register
            </Link>
            <button
              type="button"
              onClick={() => setRole('customer')}
              className="px-5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold rounded-xl transition-colors"
            >
              Continue as Demo Customer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-emerald-50/40 via-[#FAF9F5] to-[#FAF9F5] min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Role Switch Banner if user is currently browsing in Seller/Admin mode */}
        {currentRole !== 'customer' && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-amber-950 font-medium">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                You are currently viewing in <strong>{currentRole.toUpperCase()}</strong> mode.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRole('customer')}
              className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl transition-colors"
            >
              Switch to Customer View
            </button>
          </div>
        )}

        {/* Mobile / Tablet Navigation Bar */}
        <div className="lg:hidden space-y-3">
          <div className="flex items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-emerald-100 shadow-2xs">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(true)}
                className="p-2 rounded-xl bg-emerald-50 text-emerald-900 hover:bg-emerald-100 transition-colors"
                aria-label="Open customer dashboard menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-stone-900 truncate font-display">
                  {currentUser.name}
                </p>
                <p className="text-[11px] text-emerald-700 font-medium truncate">
                  {currentLocation.name}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-[11px] font-bold border border-emerald-200 shrink-0"
            >
              Change Zone
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {MOBILE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-all shrink-0 ${
                    isActive
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'bg-white text-stone-700 border border-emerald-100 hover:border-emerald-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.id === 'cart' && cartItemCount > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-900'
                      }`}
                    >
                      {cartItemCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Sidebar + Content Layout */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          <CustomerSidebar
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            currentUser={currentUser}
            currentLocation={currentLocation}
            onOpenLocationModal={() => setIsLocationModalOpen(true)}
            counts={{
              pendingOrders: pendingOrdersCount,
              totalOrders: customerOrders.length,
              cartItems: cartItemCount,
              wishlistItems: wishlist.length,
            }}
            mobileOpen={isMobileSidebarOpen}
            onCloseMobile={() => setIsMobileSidebarOpen(false)}
          />

          <div className="flex-1 w-full min-w-0">
            {isHydrating ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-40 bg-emerald-100/60 rounded-3xl" />
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-28 bg-white rounded-2xl border border-emerald-100" />
                  ))}
                </div>
              </div>
            ) : (
              <>
                {activeTab === 'overview' && (
                  <OverviewSection
                    currentUser={currentUser}
                    currentLocation={currentLocation}
                    orders={customerOrders}
                    products={products}
                    cartItemCount={cartItemCount}
                    cartTotal={cartTotal}
                    wishlistCount={wishlist.length}
                    onNavigateTab={handleSelectTab}
                    onSelectOrder={handleSelectOrder}
                    onQuickAddToCart={(product) => addToCart(product, 1)}
                    onOpenLocationModal={() => setIsLocationModalOpen(true)}
                  />
                )}

                {activeTab === 'browse' && <BrowseProductsSection />}

                {activeTab === 'orders' && (
                  <OrdersSection
                    orders={customerOrders}
                    initialSelectedOrderId={selectedOrderId}
                    onNavigateTab={handleSelectTab}
                  />
                )}

                {activeTab === 'cart' && (
                  <CartSection onNavigateTab={handleSelectTab} />
                )}

                {activeTab === 'wishlist' && (
                  <WishlistSection onNavigateTab={handleSelectTab} />
                )}

                {activeTab === 'profile' && (
                  <ProfileSection
                    onOpenLocationModal={() => setIsLocationModalOpen(true)}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </div>
  );
};
