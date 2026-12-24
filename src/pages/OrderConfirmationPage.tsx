import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, ArrowRight, Truck, Store, MapPin, Calendar, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OrderConfirmationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { orders } = useApp();

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-stone-900 font-display">Order Not Found</h2>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-semibold"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      
      {/* Top Celebratory Header */}
      <div className="bg-white rounded-3xl p-8 border border-stone-200 text-center shadow-xs space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-2xs">
          <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
        </div>
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Order Confirmed &amp; Harvest Scheduled
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
            Thank you, {order.customerName}!
          </h1>
          <p className="text-xs sm:text-sm text-stone-500">
            Order Reference: <strong className="text-stone-900 tabular-nums">#{order.id}</strong>
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/customer-dashboard"
            className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-xl transition-colors shadow-2xs flex items-center gap-2"
          >
            <span>Track in My Orders</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/products"
            className="px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold rounded-xl transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>

      {/* Fulfillment Details */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-sm font-bold text-stone-900 font-display flex items-center gap-2">
          {order.fulfillmentType === 'Delivery' ? (
            <Truck className="w-4 h-4 text-emerald-800" />
          ) : (
            <Store className="w-4 h-4 text-emerald-800" />
          )}
          <span>Fulfillment: {order.fulfillmentType}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-600 p-4 bg-stone-50 rounded-2xl border border-stone-100">
          <div>
            <span className="text-stone-400 block text-[11px]">Terrace Garden Seller</span>
            <span className="font-bold text-stone-900">{order.sellerGardenName}</span>
            <span className="block text-stone-500 text-[11px] mt-0.5">
              Distance: {order.distanceKm} KM
            </span>
          </div>

          <div>
            <span className="text-stone-400 block text-[11px]">Estimated Fulfillment Time</span>
            <span className="font-bold text-emerald-800 flex items-center gap-1 mt-0.5">
              <Clock className="w-3.5 h-3.5" />
              {order.estimatedDeliveryTime || 'Today within 2-3 hours'}
            </span>
          </div>

          <div className="sm:col-span-2 pt-2 border-t border-stone-200/60">
            {order.fulfillmentType === 'Delivery' ? (
              <div>
                <span className="text-stone-400 block text-[11px]">Delivery Address</span>
                <span className="font-medium text-stone-900">
                  {order.deliveryAddress}, {order.deliveryCity} - {order.deliveryPincode}
                </span>
              </div>
            ) : (
              <div>
                <span className="text-stone-400 block text-[11px]">Pickup Instructions</span>
                <span className="font-medium text-stone-900">
                  {order.pickupInstructions || 'Bring this order ID to the rooftop garden for handover.'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Itemized Receipt */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-sm font-bold text-stone-900 font-display">
          Receipt &amp; Items Ordered
        </h3>

        <div className="divide-y divide-stone-100 text-xs">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-stone-100 overflow-hidden shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.productName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-stone-900">{item.productName}</div>
                  <div className="text-[11px] text-stone-500">
                    Qty: {item.quantity} · {item.unitAmount}
                  </div>
                </div>
              </div>
              <div className="font-bold text-stone-900 tabular-nums">
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-stone-100 space-y-2 text-xs">
          <div className="flex items-center justify-between text-stone-600">
            <span>Subtotal</span>
            <span className="tabular-nums">₹{order.subtotal}</span>
          </div>
          <div className="flex items-center justify-between text-stone-600">
            <span>Delivery Fee</span>
            <span className="tabular-nums">
              {order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}
            </span>
          </div>
          <div className="flex items-center justify-between text-stone-600">
            <span>Payment Method</span>
            <span className="font-medium text-stone-800">{order.paymentMethod}</span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-sm font-bold text-stone-900">
            <span>Total Paid / Due</span>
            <span className="text-lg font-extrabold text-stone-950 tabular-nums">
              ₹{order.totalAmount}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};
