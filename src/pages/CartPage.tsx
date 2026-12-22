import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Truck,
  Store,
  AlertTriangle,
  MapPin,
  Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { evaluateDeliveryEligibility } from '../services/distanceService';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    currentLocation,
  } = useApp();
  const navigate = useNavigate();

  // Evaluate delivery status for each item
  const evaluatedItems = cart.map((item) => {
    const eligibility = evaluateDeliveryEligibility(
      currentLocation.lat,
      currentLocation.lng,
      item.seller.lat,
      item.seller.lng,
      item.seller.deliveryRadiusKm
    );
    return {
      ...item,
      eligibility,
    };
  });

  // Calculate highest delivery fee from sellers in cart, or 0 if pickup
  const hasDeliveryIneligible = evaluatedItems.some((i) => !i.eligibility.isDeliveryAvailable);
  const deliveryFee = cart.length > 0 ? (hasDeliveryIneligible ? 0 : 25) : 0;
  const finalTotal = cartTotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 font-display">
          Your Garden Cart is Empty
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 max-w-sm mx-auto">
          Support your local urban gardeners! Explore freshly harvested vegetables, fruits, and leafy greens.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-semibold shadow-xs"
        >
          <span>Browse Fresh Harvests</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
            Shopping Cart
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Fresh produce reserved for your order from local home gardeners
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-stone-500 hover:text-rose-600 transition-colors"
        >
          Clear All Items
        </button>
      </div>

      {/* Warning banner if any item exceeds seller radius */}
      {hasDeliveryIneligible && (
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold">
              Notice: One or more terrace gardens are beyond their doorstep delivery radius from {currentLocation.name}.
            </span>
            <p className="text-amber-800/90 text-[11px]">
              You can still place the order by selecting <strong>Local Terrace Pickup</strong> at checkout, or by removing items outside your delivery zone.
            </p>
          </div>
        </div>
      )}

      {/* Cart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Itemized List */}
        <div className="lg:col-span-8 space-y-4">
          {evaluatedItems.map(({ product, quantity, seller, eligibility }) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-2xs flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
            >
              {/* Product thumb & info */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl bg-stone-100 overflow-hidden shrink-0 border border-stone-200">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold text-emerald-800">
                    {seller.gardenName} ({seller.city})
                  </span>
                  <h3 className="text-sm font-bold text-stone-900 leading-snug">
                    {product.name}
                  </h3>
                  <div className="text-xs text-stone-500">
                    ₹{product.price} / {product.unitAmount}
                  </div>
                  
                  {/* Distance notice */}
                  <div className="pt-1">
                    {eligibility.isDeliveryAvailable ? (
                      <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                        <Truck className="w-3 h-3" />
                        {eligibility.distanceKm} KM away · Delivery Available
                      </span>
                    ) : (
                      <span className="text-[11px] text-amber-700 font-medium flex items-center gap-1">
                        <Store className="w-3 h-3 text-amber-600" />
                        {eligibility.distanceKm} KM away · Local Pickup Only
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Quantity Steppers & Price */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                  <button
                    onClick={() => updateCartQuantity(product.id, quantity - 1)}
                    className="p-1.5 text-stone-600 hover:bg-stone-100"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold text-stone-900 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => updateCartQuantity(product.id, quantity + 1)}
                    className="p-1.5 text-stone-600 hover:bg-stone-100"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right">
                  <div className="text-sm font-bold text-stone-950 tabular-nums">
                    ₹{product.price * quantity}
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(product.id)}
                  className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-stone-200 shadow-md space-y-5">
          <h2 className="text-base font-bold text-stone-900 font-display border-b border-stone-100 pb-3">
            Order Summary
          </h2>

          <div className="space-y-3 text-xs text-stone-600">
            <div className="flex items-center justify-between">
              <span>Subtotal ({cart.length} items)</span>
              <span className="font-bold text-stone-900 tabular-nums">₹{cartTotal}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span>Estimated Delivery Fee</span>
              <span className="font-bold text-stone-900 tabular-nums">
                {hasDeliveryIneligible ? 'Pickup Chosen (₹0)' : `₹${deliveryFee}`}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span>Delivery Location</span>
              <span className="font-medium text-stone-800 text-right truncate max-w-[150px]">
                {currentLocation.name}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
            <span className="text-sm font-bold text-stone-900">Total Payable</span>
            <span className="text-2xl font-extrabold text-stone-950 tabular-nums">
              ₹{hasDeliveryIneligible ? cartTotal : finalTotal}
            </span>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-3.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-stone-400 text-center">
            Zero transit warehouses · Plucked fresh on confirmed order
          </p>
        </div>

      </div>

    </div>
  );
};
