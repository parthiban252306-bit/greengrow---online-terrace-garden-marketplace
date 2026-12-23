import React from 'react';
import {
  LayoutDashboard,
  Sprout,
  Package,
  ShoppingBag,
  Heart,
  User,
  MapPin,
  X,
  ChevronRight,
} from 'lucide-react';
import { AppUser, UserLocation } from '../../types';
import { CustomerTab } from './dashboardTypes';

interface CustomerSidebarProps {
  activeTab: CustomerTab;
  onSelectTab: (tab: CustomerTab) => void;
  currentUser: AppUser | null;
  currentLocation: UserLocation;
  onOpenLocationModal: () => void;
  counts: {
    pendingOrders: number;
    totalOrders: number;
    cartItems: number;
    wishlistItems: number;
  };
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: {
  id: CustomerTab;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'browse', label: 'Browse Products', icon: Sprout },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'cart', label: 'Shopping Cart', icon: ShoppingBag },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'My Profile', icon: User },
];

export const CustomerSidebar: React.FC<CustomerSidebarProps> = ({
  activeTab,
  onSelectTab,
  currentUser,
  currentLocation,
  onOpenLocationModal,
  counts,
  mobileOpen,
  onCloseMobile,
}) => {
  const getBadge = (id: CustomerTab): number | null => {
    if (id === 'orders' && counts.pendingOrders > 0) return counts.pendingOrders;
    if (id === 'cart' && counts.cartItems > 0) return counts.cartItems;
    if (id === 'wishlist' && counts.wishlistItems > 0) return counts.wishlistItems;
    return null;
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-white border border-emerald-100/90 rounded-3xl shadow-xs overflow-hidden">
      {/* Customer Identity Header */}
      <div className="p-5 bg-gradient-to-br from-emerald-50/90 via-white to-emerald-50/40 border-b border-emerald-100">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#14422B] text-white flex items-center justify-center text-base font-bold font-display shrink-0 shadow-xs">
              {currentUser?.name?.charAt(0).toUpperCase() || 'G'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-stone-900 truncate font-display">
                {currentUser?.name || 'Guest Shopper'}
              </p>
              <p className="text-[11px] text-emerald-700 font-semibold truncate">
                GreenGrow Customer
              </p>
            </div>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg text-stone-500 hover:bg-emerald-100/60"
              aria-label="Close navigation"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Location Quick Trigger */}
        <button
          type="button"
          onClick={onOpenLocationModal}
          className="mt-4 w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-emerald-200/80 hover:border-emerald-400 text-left transition-all group"
        >
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold block">
                Delivery Zone
              </span>
              <span className="text-xs font-semibold text-stone-800 truncate block">
                {currentLocation.name}
              </span>
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-700 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Customer dashboard navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badge = getBadge(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                if (isMobile) onCloseMobile();
              }}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'text-stone-600 hover:bg-emerald-50/80 hover:text-emerald-950'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-emerald-200' : 'text-emerald-700/80'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {badge !== null && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Freshness Pledge Footer */}
      <div className="p-4 border-t border-emerald-100 bg-emerald-50/50">
        <p className="text-[11px] font-semibold text-emerald-950">
          🌿 30 KM Freshness Promise
        </p>
        <p className="text-[10px] text-stone-600 mt-0.5 leading-relaxed">
          All produce is harvested fresh from verified local terrace gardens.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-24 self-start">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-80 max-w-[85vw] p-3 h-full">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
