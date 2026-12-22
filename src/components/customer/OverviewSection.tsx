import React from 'react';
import {
  Package,
  Clock,
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
  Sprout,
  MapPin,
  Heart,
  Truck,
  Store,
} from 'lucide-react';
import { AppUser, Order, Product, UserLocation } from '../../types';
import {
  CustomerTab,
  getNormalizedOrderStage,
  getOrderStageBadgeClasses,
} from './dashboardTypes';

interface OverviewSectionProps {
  currentUser: AppUser | null;
  currentLocation: UserLocation;
  orders: Order[];
  products: Product[];
  cartItemCount: number;
  cartTotal: number;
  wishlistCount: number;
  onNavigateTab: (tab: CustomerTab) => void;
  onSelectOrder: (orderId: string) => void;
  onQuickAddToCart: (product: Product) => void;
  onOpenLocationModal: () => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  currentUser,
  currentLocation,
  orders,
  products,
  cartItemCount,
  cartTotal,
  wishlistCount,
  onNavigateTab,
  onSelectOrder,
  onQuickAddToCart,
  onOpenLocationModal,
}) => {
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => {
    const stage = getNormalizedOrderStage(o.status);
    return stage === 'Pending' || stage === 'Confirmed' || stage === 'Shipped';
  }).length;
  const completedOrders = orders.filter(
    (o) => getNormalizedOrderStage(o.status) === 'Delivered'
  ).length;
  const totalSpent = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const recentOrders = orders.slice(0, 4);
  const featuredHarvests = products.filter((p) => p.isAvailable).slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#14422B] via-emerald-900 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/15 text-emerald-100 px-3 py-1 rounded-full">
              <Sprout className="w-3.5 h-3.5 text-emerald-300" />
              Customer Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
              Welcome back, {currentUser?.name || 'Valued Shopper'}!
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              Fresh chemical-free harvests from verified rooftop gardens near{' '}
              <button
                type="button"
                onClick={onOpenLocationModal}
                className="font-bold text-white underline underline-offset-2 hover:text-emerald-200 inline-flex items-center gap-1"
              >
                <MapPin className="w-3.5 h-3.5" />
                {currentLocation.name}
              </button>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateTab('browse')}
              className="px-4 py-2.5 bg-white text-emerald-950 hover:bg-emerald-50 font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2"
            >
              <Sprout className="w-4 h-4 text-emerald-700" />
              <span>Browse Harvests</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('cart')}
              className="px-4 py-2.5 bg-emerald-700/60 hover:bg-emerald-700 text-white border border-emerald-500/40 font-bold text-xs rounded-xl transition-all flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart ({cartItemCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigateTab('orders')}
          className="text-left bg-white p-5 rounded-2xl border border-emerald-100 hover:border-emerald-300 shadow-2xs hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500">Total Orders</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-stone-900 font-display tabular-nums">
              {totalOrders}
            </span>
            <span className="text-[11px] font-semibold text-emerald-700 tabular-nums">
              ₹{totalSpent} spent
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('orders')}
          className="text-left bg-white p-5 rounded-2xl border border-emerald-100 hover:border-amber-300 shadow-2xs hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500">Pending Orders</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-stone-900 font-display tabular-nums">
              {pendingOrders}
            </span>
            <span className="text-[11px] font-semibold text-amber-700">
              In progress
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('orders')}
          className="text-left bg-white p-5 rounded-2xl border border-emerald-100 hover:border-emerald-300 shadow-2xs hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500">Completed Orders</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-100/80 text-emerald-800 flex items-center justify-center group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-stone-900 font-display tabular-nums">
              {completedOrders}
            </span>
            <span className="text-[11px] font-semibold text-emerald-700">
              Delivered fresh
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('wishlist')}
          className="text-left bg-white p-5 rounded-2xl border border-emerald-100 hover:border-rose-200 shadow-2xs hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500">Saved &amp; Cart</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Heart className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-stone-900 font-display tabular-nums">
              {wishlistCount}
            </span>
            <span className="text-[11px] font-semibold text-stone-600 tabular-nums">
              Cart: ₹{cartTotal}
            </span>
          </div>
        </button>
      </div>

      {/* Recent Order Activity + Quick Fresh Picks */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Recent Order Activity */}
        <div className="xl:col-span-7 bg-white rounded-3xl border border-emerald-100 shadow-2xs overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-stone-900 font-display">
                Recent Order Activity
              </h2>
              <p className="text-[11px] text-stone-500">
                Live updates from your neighbourhood terrace growers
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('orders')}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentOrders.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-stone-900 font-display">
                No recent orders yet
              </h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explore fresh vegetables, fruits, and leafy greens grown nearby to place your first order.
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('browse')}
                className="px-4 py-2 bg-emerald-800 text-white text-xs font-semibold rounded-xl hover:bg-emerald-900 transition-colors"
              >
                Browse Fresh Produce
              </button>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {recentOrders.map((order) => {
                const stage = getNormalizedOrderStage(order.status);
                const badgeClass = getOrderStageBadgeClasses(stage);
                const firstItem = order.items[0];
                const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);

                return (
                  <div
                    key={order.id}
                    className="p-4 sm:px-6 hover:bg-emerald-50/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-stone-100 overflow-hidden shrink-0 border border-stone-200">
                        {firstItem ? (
                          <img
                            src={firstItem.imageUrl}
                            alt={firstItem.productName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-stone-400">
                            <Package className="w-5 h-5" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-emerald-800">
                            #{order.id}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeClass}`}
                          >
                            {stage} · {order.status}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-stone-900 truncate mt-0.5">
                          {firstItem?.productName}
                          {order.items.length > 1
                            ? ` + ${order.items.length - 1} more`
                            : ''}
                        </p>
                        <div className="text-[11px] text-stone-500 flex items-center gap-2 mt-0.5">
                          <span className="truncate">{order.sellerGardenName}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            {order.fulfillmentType === 'Pickup' ? (
                              <Store className="w-3 h-3 text-emerald-700" />
                            ) : (
                              <Truck className="w-3 h-3 text-emerald-700" />
                            )}
                            {totalQty} qty
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="text-sm font-extrabold text-stone-950 tabular-nums">
                        ₹{order.totalAmount}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order.id)}
                        className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[11px] font-bold rounded-lg border border-emerald-200 transition-colors"
                      >
                        Track Order
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Nearby Picks */}
        <div className="xl:col-span-5 bg-white rounded-3xl border border-emerald-100 shadow-2xs overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-stone-900 font-display">
                Fresh Today Nearby
              </h2>
              <p className="text-[11px] text-stone-500">
                Sunrise harvests ready to add
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('browse')}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
            >
              <span>Shop All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 space-y-3">
            {featuredHarvests.map((product) => (
              <div
                key={product.id}
                className="p-3 rounded-2xl border border-stone-200/80 hover:border-emerald-300 bg-stone-50/40 hover:bg-white transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover shrink-0 border border-stone-200"
                  />
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-stone-900 truncate">
                      {product.name}
                    </h3>
                    <p className="text-[11px] text-stone-500 truncate">
                      {product.sellerName}
                    </p>
                    <p className="text-xs font-extrabold text-emerald-800 mt-0.5 tabular-nums">
                      ₹{product.price}{' '}
                      <span className="font-normal text-[10px] text-stone-500">
                        / {product.unitAmount}
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onQuickAddToCart(product)}
                  className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white text-[11px] font-bold rounded-xl transition-colors shrink-0"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
