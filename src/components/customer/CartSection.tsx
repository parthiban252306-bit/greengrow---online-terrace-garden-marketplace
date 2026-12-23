import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Truck,
  Store,
  AlertTriangle,
  Sprout,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { evaluateDeliveryEligibility } from '../../services/distanceService';
import { CustomerTab } from './dashboardTypes';

interface CartSectionProps {
  onNavigateTab: (tab: CustomerTab) => void;
}

export const CartSection: React.FC<CartSectionProps> = ({ onNavigateTab }) => {
  const {
    cart,
    cartTotal,
    currentLocation,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useApp();
  const navigate = useNavigate();

  const evaluatedItems = cart.map((item) => {
    const eligibility = evaluateDeliveryEligibility(
      currentLocation.lat,
      currentLocation.lng,
      item.seller.lat,
      item.seller.lng,
      item.seller.deliveryRadiusKm
    );
    return { ...item, eligibility };
  });

  const hasDeliveryIneligible = evaluatedItems.some(
    (item) => !item.eligibility.isDeliveryAvailable
  );
  const deliveryFee = cart.length > 0 ? (hasDeliveryIneligible ? 0 : 25) : 0;
  const totalPayable = cartTotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-stone-900 font-display">
          Your Shopping Cart is Empty
        </h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
          Add freshly harvested organic vegetables, terrace fruits, or leafy greens from nearby home gardens.
        </p>
        <button
          type="button"
          onClick={() => onNavigateTab('browse')}
          className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-2"
        >
          <Sprout className="w-4 h-4" />
          <span>Browse Products</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-stone-900 font-display">
            Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Adjust quantities or proceed directly to doorstep delivery or local pickup checkout
          </p>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200/70 transition-colors"
        >
          Clear Cart
        </button>
      </div>

      {hasDeliveryIneligible && (
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">
              Some garden items are outside the doorstep delivery radius for {currentLocation.name}.
            </p>
            <p className="text-amber-800/90 text-[11px] mt-0.5">
              You can select <strong>Local Terrace Pickup (₹0)</strong> at checkout or remove out-of-radius items.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Cart Items */}
        <div className="xl:col-span-8 space-y-3">
          {evaluatedItems.map(({ product, quantity, seller, eligibility }) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-emerald-100 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-xl object-cover bg-stone-100 border border-stone-200 shrink-0"
                />
                <div className="min-w-0 space-y-1">
                  <span className="text-[11px] font-bold text-emerald-800 block truncate">
                    {seller.gardenName} ({seller.city})
                  </span>
                  <h3 className="text-sm font-bold text-stone-900 truncate">
                    {product.name}
                  </h3>
                  <p className="text-xs text-stone-500">
                    ₹{product.price} / {product.unitAmount}
                  </p>
                  {eligibility.isDeliveryAvailable ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                      <Truck className="w-3 h-3" />
                      {eligibility.distanceKm} KM · Delivery Available
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700">
                      <Store className="w-3 h-3" />
                      {eligibility.distanceKm} KM · Local Pickup Only
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100 shrink-0">
                {/* Quantity Controls */}
                <div className="inline-flex items-center border border-emerald-200 rounded-xl bg-emerald-50/40 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(product.id, quantity - 1)}
                    className="p-2 text-stone-700 hover:bg-emerald-100 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3.5 text-xs font-extrabold text-stone-900 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(product.id, quantity + 1)}
                    className="p-2 text-stone-700 hover:bg-emerald-100 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right min-w-[64px]">
                  <span className="text-sm font-extrabold text-stone-950 tabular-nums">
                    ₹{product.price * quantity}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(product.id)}
                  className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  title="Remove item"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="xl:col-span-4 bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-5">
          <h3 className="text-base font-bold text-stone-900 font-display pb-3 border-b border-stone-100">
            Cart Price Summary
          </h3>

          <div className="space-y-2.5 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-bold text-stone-900 tabular-nums">₹{cartTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Delivery</span>
              <span className="font-bold text-stone-900 tabular-nums">
                {hasDeliveryIneligible ? 'Pickup (₹0)' : `₹${deliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Platform Fee</span>
              <span className="font-bold text-emerald-700">FREE</span>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
            <span className="text-sm font-bold text-stone-900">Total Price</span>
            <span className="text-2xl font-extrabold text-stone-950 tabular-nums">
              ₹{totalPayable}
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="w-full py-3 px-4 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('browse')}
            className="w-full py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold rounded-xl border border-emerald-200 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
