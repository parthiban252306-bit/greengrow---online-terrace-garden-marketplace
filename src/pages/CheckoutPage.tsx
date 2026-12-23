import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Truck,
  Store,
  MapPin,
  CheckCircle,
  AlertCircle,
  CreditCard,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { evaluateDeliveryEligibility } from '../services/distanceService';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartTotal,
    currentLocation,
    currentUser,
    createOrder,
  } = useApp();
  const navigate = useNavigate();

  // Evaluate items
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

  const hasDeliveryIneligible = evaluatedItems.some((i) => !i.eligibility.isDeliveryAvailable);

  // Fulfillment option: default to Pickup if delivery is ineligible
  const [fulfillmentType, setFulfillmentType] = useState<'Delivery' | 'Pickup'>(
    hasDeliveryIneligible ? 'Pickup' : 'Delivery'
  );

  // Address fields
  const [fullName, setFullName] = useState(currentUser?.name || 'Sathish Kumar');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 98401 23456');
  const [streetAddress, setStreetAddress] = useState(
    currentUser?.address || 'Flat 302, Green Meadows Apartment, 5th Cross Road'
  );
  const [city, setCity] = useState(currentUser?.city || currentLocation.city || 'Madurai');
  const [pincode, setPincode] = useState(currentUser?.pincode || currentLocation.pincode || '625020');
  const [deliveryNotes, setDeliveryNotes] = useState('');

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'UPI on Delivery' | 'Cash on Delivery' | 'Online (Demo)'>(
    'UPI on Delivery'
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-stone-900 font-display">No items to checkout</h2>
        <Link
          to="/products"
          className="inline-block px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-semibold"
        >
          Return to Marketplace
        </Link>
      </div>
    );
  }

  const deliveryFee = fulfillmentType === 'Delivery' ? 25 : 0;
  const totalPayable = cartTotal + deliveryFee;

  // Primary seller in cart (or first seller)
  const primarySeller = cart[0]?.seller;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderId = createOrder({
      customerId: currentUser?.id || 'cust-guest',
      customerName: fullName,
      customerPhone: phone,
      sellerId: primarySeller.id,
      sellerGardenName: primarySeller.gardenName,
      items: cart.map((i) => ({
        productId: i.product.id,
        productName: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        unitAmount: i.product.unitAmount,
        imageUrl: i.product.imageUrl,
      })),
      fulfillmentType,
      deliveryAddress: fulfillmentType === 'Delivery' ? streetAddress : undefined,
      deliveryCity: fulfillmentType === 'Delivery' ? city : undefined,
      deliveryPincode: fulfillmentType === 'Delivery' ? pincode : undefined,
      distanceKm: evaluatedItems[0]?.eligibility.distanceKm || 2.4,
      deliveryFee,
      subtotal: cartTotal,
      totalAmount: totalPayable,
      status: 'Order Placed',
      paymentMethod,
      pickupInstructions:
        fulfillmentType === 'Pickup'
          ? `Collect directly from ${primarySeller.gardenName}: ${primarySeller.pickupAddress}. Hours: ${primarySeller.pickupTimings}`
          : undefined,
    });

    setTimeout(() => {
      navigate(`/order-confirmation/${orderId}`);
    }, 400);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div>
        <button
          onClick={() => navigate('/cart')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-emerald-900 mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </button>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
          Checkout &amp; Harvest Schedule
        </h1>
        <p className="text-xs text-stone-500 mt-0.5">
          Order directly from verified home terrace growers within your neighbourhood radius
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Fulfillment & Address */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Fulfillment Method Selector */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-stone-900 font-display">
              1. Choose Fulfillment Method
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Doorstep Delivery Option */}
              <button
                type="button"
                disabled={hasDeliveryIneligible}
                onClick={() => setFulfillmentType('Delivery')}
                className={`p-4 rounded-2xl border text-left transition-all relative ${
                  fulfillmentType === 'Delivery'
                    ? 'border-emerald-700 bg-emerald-50/70 ring-1 ring-emerald-700/30'
                    : hasDeliveryIneligible
                    ? 'bg-stone-50 border-stone-200 opacity-60 cursor-not-allowed'
                    : 'border-stone-200 hover:border-emerald-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <Truck className="w-4 h-4 text-emerald-800" />
                  <span className="font-bold text-sm text-stone-900">Doorstep Delivery</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Delivered straight from the rooftop garden within 2–3 hours. Flat ₹25 local delivery fee.
                </p>
                {hasDeliveryIneligible && (
                  <span className="text-[11px] font-semibold text-rose-700 mt-2 block">
                    Unavailable: Garden is &gt;30 KM from your location
                  </span>
                )}
              </button>

              {/* Local Terrace Pickup Option */}
              <button
                type="button"
                onClick={() => setFulfillmentType('Pickup')}
                className={`p-4 rounded-2xl border text-left transition-all relative ${
                  fulfillmentType === 'Pickup'
                    ? 'border-emerald-700 bg-emerald-50/70 ring-1 ring-emerald-700/30'
                    : 'border-stone-200 hover:border-emerald-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <Store className="w-4 h-4 text-emerald-800" />
                  <span className="font-bold text-sm text-stone-900">Local Terrace Pickup</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Visit the garden, meet your neighbour grower, and pick up fresh produce in person. Free!
                </p>
                <span className="text-[11px] font-semibold text-emerald-700 mt-2 block">
                  ₹0 Delivery Fee · No radius restrictions
                </span>
              </button>
            </div>
          </div>

          {/* Delivery Address or Pickup Details */}
          {fulfillmentType === 'Delivery' ? (
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-4">
              <h2 className="text-base font-bold text-stone-900 font-display flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-800" />
                <span>2. Delivery Address</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  Street Address &amp; House/Apartment No. <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  Delivery Notes / Gate Instructions (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ring bell 302, please leave in bag on porch"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:bg-white"
                />
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-4">
              <h2 className="text-base font-bold text-stone-900 font-display flex items-center gap-2">
                <Store className="w-4 h-4 text-emerald-800" />
                <span>2. Terrace Garden Pickup Location</span>
              </h2>

              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 text-xs space-y-2">
                <div className="font-bold text-stone-900 text-sm">
                  {primarySeller.gardenName}
                </div>
                <p className="text-stone-700">
                  {primarySeller.pickupAddress || primarySeller.address}
                </p>
                <div className="pt-1 text-emerald-900">
                  <strong>Pickup Hours:</strong> {primarySeller.pickupTimings || '7:00 AM - 10:00 AM & 5:00 PM - 7:30 PM'}
                </div>
                <div className="text-stone-600">
                  <strong>Contact Grower:</strong> {primarySeller.ownerName} ({primarySeller.phone})
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Your Phone (for SMS PIN) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:bg-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Payment Method */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-stone-900 font-display flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-800" />
              <span>3. Payment Method</span>
            </h2>

            <div className="space-y-2.5">
              {[
                {
                  id: 'UPI on Delivery',
                  title: 'UPI on Delivery / Pickup (Google Pay, PhonePe, Paytm)',
                  desc: 'Scan QR code when receiving fresh produce',
                },
                {
                  id: 'Cash on Delivery',
                  title: 'Cash on Delivery / Pickup (COD)',
                  desc: 'Pay cash directly to gardener or delivery courier',
                },
                {
                  id: 'Online (Demo)',
                  title: 'Instant Online Demo Payment',
                  desc: 'Simulated prepaid transaction with immediate confirmation',
                },
              ].map((m) => (
                <label
                  key={m.id}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === m.id
                      ? 'border-emerald-700 bg-emerald-50/60'
                      : 'border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === m.id}
                    onChange={() => setPaymentMethod(m.id as any)}
                    className="mt-1 accent-emerald-800"
                  />
                  <div>
                    <div className="text-xs font-bold text-stone-900">{m.title}</div>
                    <div className="text-[11px] text-stone-500">{m.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Order Summary & Place Button */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-md space-y-6 lg:sticky lg:top-24">
          <h2 className="text-base font-bold text-stone-900 font-display pb-3 border-b border-stone-100">
            Order Review ({cart.length} items)
          </h2>

          {/* Mini item list */}
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 overflow-hidden shrink-0">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 truncate max-w-[170px]">
                      {item.product.name}
                    </div>
                    <div className="text-[11px] text-stone-500">
                      Qty: {item.quantity} · {item.product.unitAmount}
                    </div>
                  </div>
                </div>
                <div className="font-bold text-stone-900 tabular-nums">
                  ₹{item.product.price * item.quantity}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing calculations */}
          <div className="pt-4 border-t border-stone-100 space-y-2.5 text-xs text-stone-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-stone-900 tabular-nums">₹{cartTotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Fulfillment Fee ({fulfillmentType})</span>
              <span className="font-bold text-stone-900 tabular-nums">
                {fulfillmentType === 'Pickup' ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Platform Service Fee</span>
              <span className="font-bold text-emerald-800">FREE (0% Fee)</span>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
            <span className="text-sm font-bold text-stone-900">Total Payable</span>
            <span className="text-2xl font-extrabold text-stone-950 tabular-nums">
              ₹{totalPayable}
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 bg-emerald-800 hover:bg-emerald-900 disabled:bg-stone-300 text-white font-bold text-sm rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle className="w-4 h-4" />
            <span>{isSubmitting ? 'Confirming Order...' : 'Confirm & Place Order'}</span>
          </button>

          <div className="p-3 bg-stone-50 rounded-xl text-[11px] text-stone-500 space-y-1">
            <div className="font-semibold text-stone-800 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Direct Harvest Guarantee</span>
            </div>
            <p>
              Your produce will only be harvested upon this confirmation. You will receive real-time status updates in My Orders.
            </p>
          </div>
        </div>

      </form>

    </div>
  );
};
