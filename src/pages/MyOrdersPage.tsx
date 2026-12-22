import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Truck,
  Store,
  Clock,
  CheckCircle2,
  Package,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OrderStatus } from '../types';

const ORDER_STEPS: OrderStatus[] = [
  'Order Placed',
  'Seller Confirmed',
  'Harvesting & Packing',
  'Out for Delivery',
  'Delivered',
];

export const MyOrdersPage: React.FC = () => {
  const { orders } = useApp();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    orders[0]?.id || null
  );

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  const getStepIndex = (status: OrderStatus) => {
    if (status === 'Ready for Pickup') return 3;
    if (status === 'Completed') return 4;
    return ORDER_STEPS.indexOf(status);
  };

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 font-display">No Orders Yet</h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto">
          You haven't ordered from any terrace gardens yet. Discover fresh organic vegetables and fruits nearby.
        </p>
        <Link
          to="/products"
          className="inline-block px-6 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-semibold"
        >
          Explore Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
          My Garden Orders &amp; Tracking
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Monitor harvest progress and doorstep delivery from your local terrace growers
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Orders List */}
        <div className="lg:col-span-5 space-y-3">
          {orders.map((order) => {
            const isSelected = order.id === selectedOrder?.id;
            return (
              <div
                key={order.id}
                onClick={() => setSelectedOrderId(order.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-white border-emerald-700 shadow-md ring-1 ring-emerald-700/20'
                    : 'bg-white/80 border-stone-200 hover:border-emerald-300 hover:bg-white shadow-2xs'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-emerald-800">
                      #{order.id}
                    </span>
                    <h3 className="text-sm font-bold text-stone-900 mt-0.5">
                      {order.sellerGardenName}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {order.items.length} item{order.items.length > 1 ? 's' : ''} · {order.fulfillmentType}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-stone-900 tabular-nums">
                      ₹{order.totalAmount}
                    </span>
                    <span className="block text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md mt-1">
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Detailed Tracking View */}
        {selectedOrder && (
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
            
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  Order Details
                </span>
                <h2 className="text-xl font-bold text-stone-900 font-display">
                  Order #{selectedOrder.id}
                </h2>
                <div className="text-xs text-stone-500 flex items-center gap-2 mt-0.5">
                  <span>From: {selectedOrder.sellerGardenName}</span>
                  <span>·</span>
                  <span>{new Date(selectedOrder.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs text-stone-400 block">Total Amount</span>
                <span className="text-xl font-extrabold text-stone-950 tabular-nums">
                  ₹{selectedOrder.totalAmount}
                </span>
              </div>
            </div>

            {/* HARVEST & DELIVERY TRACKING TIMELINE */}
            <div className="p-5 bg-[#FAF9F5] rounded-2xl border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-800" />
                  <span>Harvest &amp; Fulfillment Timeline</span>
                </span>
                <span className="text-xs font-semibold text-emerald-800">
                  {selectedOrder.estimatedDeliveryTime || 'Today'}
                </span>
              </div>

              {/* Steps Progress */}
              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                {[
                  {
                    title: 'Order Placed',
                    desc: 'Your order request was dispatched to the terrace gardener.',
                  },
                  {
                    title: 'Seller Confirmed',
                    desc: 'Grower accepted the request and scheduled morning harvest.',
                  },
                  {
                    title: 'Harvesting & Packing',
                    desc: 'Produce plucked fresh from containers and packed in eco bags.',
                  },
                  {
                    title: selectedOrder.fulfillmentType === 'Pickup' ? 'Ready for Pickup' : 'Out for Delivery',
                    desc:
                      selectedOrder.fulfillmentType === 'Pickup'
                        ? 'Ready at terrace garden entrance for handover.'
                        : `Delivery partner on way within local radius (${selectedOrder.distanceKm} KM).`,
                  },
                  {
                    title: 'Delivered / Completed',
                    desc: 'Delivered fresh to your dining table.',
                  },
                ].map((step, idx) => {
                  const currentIdx = getStepIndex(selectedOrder.status);
                  const isDone = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;

                  return (
                    <div key={step.title} className="relative">
                      <div
                        className={`absolute -left-6 top-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isDone
                            ? 'bg-emerald-800 text-white'
                            : 'bg-stone-200 text-stone-500'
                        }`}
                      >
                        {isDone ? '✓' : idx + 1}
                      </div>
                      <div className="space-y-0.5">
                        <div
                          className={`text-xs font-bold ${
                            isCurrent ? 'text-emerald-900 font-extrabold' : isDone ? 'text-stone-900' : 'text-stone-400'
                          }`}
                        >
                          {step.title} {isCurrent && '(In Progress)'}
                        </div>
                        <p className="text-[11px] text-stone-500 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Address / Pickup info */}
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 text-xs text-stone-600 space-y-1">
              <span className="font-bold text-stone-900 block">
                {selectedOrder.fulfillmentType === 'Delivery' ? 'Delivery Address:' : 'Pickup Instructions:'}
              </span>
              <p>
                {selectedOrder.fulfillmentType === 'Delivery'
                  ? `${selectedOrder.deliveryAddress}, ${selectedOrder.deliveryCity} - ${selectedOrder.deliveryPincode}`
                  : selectedOrder.pickupInstructions}
              </p>
              <div className="pt-1 text-[11px] text-stone-500">
                Payment: <strong>{selectedOrder.paymentMethod}</strong> · Distance: <strong>{selectedOrder.distanceKm} KM</strong>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                Ordered Items
              </h3>
              <div className="divide-y divide-stone-100 text-xs">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-stone-100 overflow-hidden shrink-0">
                        <img
                          src={item.imageUrl}
                          alt={item.productName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-semibold text-stone-900 block">{item.productName}</span>
                        <span className="text-[11px] text-stone-500">
                          {item.quantity} x {item.unitAmount}
                        </span>
                      </div>
                    </div>
                    <div className="font-bold text-stone-900 tabular-nums">
                      ₹{item.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
