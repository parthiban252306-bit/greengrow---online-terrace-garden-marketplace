import React, { useEffect, useMemo, useState } from 'react';
import {
  Package,
  Clock,
  CheckCircle2,
  Truck,
  Store,
  RefreshCw,
  MapPin,
  Sprout,
  ShoppingBag,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Order } from '../../types';
import {
  CustomerTab,
  NormalizedOrderStage,
  getNormalizedOrderStage,
  getOrderStageBadgeClasses,
  getOrderTrackingStepIndex,
} from './dashboardTypes';

interface OrdersSectionProps {
  orders: Order[];
  initialSelectedOrderId?: string | null;
  onNavigateTab: (tab: CustomerTab) => void;
}

const FILTER_STAGES: ('All' | NormalizedOrderStage)[] = [
  'All',
  'Pending',
  'Confirmed',
  'Shipped',
  'Delivered',
];

export const OrdersSection: React.FC<OrdersSectionProps> = ({
  orders,
  initialSelectedOrderId,
  onNavigateTab,
}) => {
  const { products, addToCart, showToast } = useApp();
  const [stageFilter, setStageFilter] = useState<'All' | NormalizedOrderStage>('All');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    initialSelectedOrderId || orders[0]?.id || null
  );

  useEffect(() => {
    if (initialSelectedOrderId) {
      setSelectedOrderId(initialSelectedOrderId);
      setStageFilter('All');
    }
  }, [initialSelectedOrderId]);

  const filteredOrders = useMemo(() => {
    if (stageFilter === 'All') return orders;
    return orders.filter((o) => getNormalizedOrderStage(o.status) === stageFilter);
  }, [orders, stageFilter]);

  const selectedOrder =
    filteredOrders.find((o) => o.id === selectedOrderId) || filteredOrders[0] || null;

  const handleReorder = (order: Order) => {
    let addedCount = 0;
    order.items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (product) {
        const res = addToCart(product, item.quantity);
        if (res.success) addedCount += 1;
      }
    });
    if (addedCount > 0) {
      showToast(`Added ${addedCount} item(s) from #${order.id} to your cart`);
      onNavigateTab('cart');
    } else {
      showToast('Original harvest items are currently unavailable');
    }
  };

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <Package className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-stone-900 font-display">No Orders Yet</h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
          You have not placed any terrace garden orders yet. Explore nearby organic produce and track your harvest in real time.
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
      {/* Header & Filter Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-stone-900 font-display">
            My Garden Orders ({orders.length})
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Track order confirmation, morning harvest packing, and local delivery status
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_STAGES.map((stage) => (
            <button
              key={stage}
              type="button"
              onClick={() => setStageFilter(stage)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                stageFilter === stage
                  ? 'bg-emerald-800 text-white shadow-2xs'
                  : 'bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/60'
              }`}
            >
              {stage}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-emerald-100 space-y-3">
          <Package className="w-10 h-10 text-stone-300 mx-auto" />
          <h3 className="text-sm font-bold text-stone-900 font-display">
            No {stageFilter.toLowerCase()} orders found
          </h3>
          <button
            type="button"
            onClick={() => setStageFilter('All')}
            className="text-xs font-bold text-emerald-800 hover:underline"
          >
            Show all orders
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Column: Orders List */}
          <div className="xl:col-span-5 space-y-3">
            {filteredOrders.map((order) => {
              const isSelected = order.id === selectedOrder?.id;
              const stage = getNormalizedOrderStage(order.status);
              const badgeClasses = getOrderStageBadgeClasses(stage);
              const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);

              return (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? 'bg-white border-emerald-700 shadow-md ring-2 ring-emerald-700/15'
                      : 'bg-white border-emerald-100 hover:border-emerald-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-extrabold text-emerald-800">
                          #{order.id}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeClasses}`}
                        >
                          {stage}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-stone-900 truncate">
                        {order.sellerGardenName}
                      </h3>
                      <p className="text-xs text-stone-500 truncate">
                        {order.items.map((i) => `${i.productName} ×${i.quantity}`).join(', ')}
                      </p>
                      <div className="text-[11px] text-stone-400">
                        {new Date(order.createdAt).toLocaleDateString()} · {totalQty} item
                        {totalQty > 1 ? 's' : ''} · {order.fulfillmentType}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-base font-extrabold text-stone-950 tabular-nums block">
                        ₹{order.totalAmount}
                      </span>
                      <span className="text-[10px] font-medium text-stone-500 block mt-1">
                        {order.status}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Order Tracking & Detail Panel */}
          {selectedOrder && (
            <div className="xl:col-span-7 bg-white rounded-3xl p-5 sm:p-7 border border-emerald-100 shadow-xs space-y-6">
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Order #{selectedOrder.id}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getOrderStageBadgeClasses(
                        getNormalizedOrderStage(selectedOrder.status)
                      )}`}
                    >
                      {getNormalizedOrderStage(selectedOrder.status)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 font-display mt-1">
                    {selectedOrder.sellerGardenName}
                  </h3>
                  <p className="text-xs text-stone-500">
                    Placed on {new Date(selectedOrder.createdAt).toLocaleString()} ·{' '}
                    {selectedOrder.paymentMethod}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleReorder(selectedOrder)}
                    className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reorder</span>
                  </button>
                </div>
              </div>

              {/* 4-Stage Tracking Stepper */}
              <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-emerald-700" />
                    <span>Order Tracking</span>
                  </span>
                  <span className="text-xs font-semibold text-emerald-800 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
                    {selectedOrder.status}
                  </span>
                </div>

                {selectedOrder.status === 'Cancelled' ? (
                  <div className="flex items-center gap-2 text-xs text-rose-700 font-semibold bg-rose-50 p-3 rounded-xl border border-rose-200">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>This order was cancelled.</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                    {[
                      {
                        label: 'Pending',
                        sub: 'Order Placed',
                        icon: ShoppingBag,
                      },
                      {
                        label: 'Confirmed',
                        sub: 'Confirmed & Packing',
                        icon: Sprout,
                      },
                      {
                        label: 'Shipped',
                        sub:
                          selectedOrder.fulfillmentType === 'Pickup'
                            ? 'Ready for Pickup'
                            : 'Out for Delivery',
                        icon: selectedOrder.fulfillmentType === 'Pickup' ? Store : Truck,
                      },
                      {
                        label: 'Delivered',
                        sub: 'Received Fresh',
                        icon: CheckCircle2,
                      },
                    ].map((step, idx) => {
                      const currentStepIdx = getOrderTrackingStepIndex(selectedOrder.status);
                      const isCompleted = idx <= currentStepIdx;
                      const isCurrent = idx === currentStepIdx;
                      const Icon = step.icon;

                      return (
                        <div
                          key={step.label}
                          className={`p-3 rounded-xl border transition-all ${
                            isCurrent
                              ? 'bg-white border-emerald-600 shadow-xs ring-1 ring-emerald-600/20'
                              : isCompleted
                              ? 'bg-emerald-800 text-white border-emerald-800'
                              : 'bg-white/70 border-stone-200 text-stone-400'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <Icon
                              className={`w-4 h-4 ${
                                isCurrent
                                  ? 'text-emerald-700'
                                  : isCompleted
                                  ? 'text-emerald-200'
                                  : 'text-stone-400'
                              }`}
                            />
                            <span
                              className={`text-[10px] font-bold ${
                                isCurrent
                                  ? 'text-emerald-700'
                                  : isCompleted
                                  ? 'text-emerald-200'
                                  : 'text-stone-400'
                              }`}
                            >
                              {isCompleted ? '✓' : `0${idx + 1}`}
                            </span>
                          </div>
                          <div
                            className={`text-xs font-bold ${
                              isCurrent
                                ? 'text-emerald-950'
                                : isCompleted
                                ? 'text-white'
                                : 'text-stone-500'
                            }`}
                          >
                            {step.label}
                          </div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              isCurrent
                                ? 'text-emerald-700 font-medium'
                                : isCompleted
                                ? 'text-emerald-100'
                                : 'text-stone-400'
                            }`}
                          >
                            {step.sub}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {selectedOrder.estimatedDeliveryTime && (
                  <p className="text-[11px] text-emerald-900 font-medium">
                    Estimated schedule: <strong>{selectedOrder.estimatedDeliveryTime}</strong>
                  </p>
                )}
              </div>

              {/* Fulfillment Info */}
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 text-xs space-y-1">
                <div className="font-bold text-stone-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  <span>
                    {selectedOrder.fulfillmentType === 'Delivery'
                      ? 'Delivery Address'
                      : 'Terrace Pickup Instructions'}
                  </span>
                </div>
                <p className="text-stone-600">
                  {selectedOrder.fulfillmentType === 'Delivery'
                    ? `${selectedOrder.deliveryAddress || 'Address on file'}, ${
                        selectedOrder.deliveryCity || ''
                      } ${selectedOrder.deliveryPincode ? `- ${selectedOrder.deliveryPincode}` : ''}`
                    : selectedOrder.pickupInstructions ||
                      `Collect directly from ${selectedOrder.sellerGardenName}`}
                </p>
                <p className="text-[11px] text-stone-500">
                  Distance: <strong>{selectedOrder.distanceKm} KM</strong>
                </p>
              </div>

              {/* Product Details & Price Breakdown */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Product Details
                </h4>
                <div className="divide-y divide-stone-100 border border-stone-100 rounded-2xl px-4">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="py-3 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.imageUrl}
                          alt={item.productName}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-xl object-cover bg-stone-100 border border-stone-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-stone-900 truncate">
                            {item.productName}
                          </p>
                          <p className="text-[11px] text-stone-500">
                            Qty: {item.quantity} × ₹{item.price} ({item.unitAmount})
                          </p>
                        </div>
                      </div>
                      <span className="font-extrabold text-stone-900 tabular-nums shrink-0">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="pt-2 space-y-1.5 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Items Subtotal</span>
                    <span className="font-semibold text-stone-900 tabular-nums">
                      ₹{selectedOrder.subtotal}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-stone-900 tabular-nums">
                      {selectedOrder.deliveryFee === 0 ? 'FREE' : `₹${selectedOrder.deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-stone-100 text-sm font-extrabold text-stone-950">
                    <span>Total Price</span>
                    <span className="tabular-nums">₹{selectedOrder.totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
