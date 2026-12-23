import React, { useState } from 'react';
import {
  Store,
  Package,
  ShoppingBag,
  DollarSign,
  Plus,
  Edit2,
  Trash2,
  MapPin,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  Compass,
  AlertCircle,
  Sliders,
  Settings,
  Eye,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product, ProductCategory, ProductUnit, OrderStatus } from '../types';
import {
  VEGETABLES_IMAGE,
  FRUITS_IMAGE,
  GARDENER_STORY_IMAGE,
  SELLER_GARDEN_IMAGE,
} from '../data/mockData';

export const SellerDashboardPage: React.FC = () => {
  const {
    sellers,
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    updateSeller,
    updateOrderStatus,
    currentUser,
    setRole,
  } = useApp();

  // Active seller is default seller-1 or matched to user
  const activeSeller = sellers.find((s) => s.id === currentUser?.sellerGardenId) || sellers[0];

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'settings'>('overview');

  // Product Add / Edit modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Form states for Product
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('Vegetables');
  const [formDesc, setFormDesc] = useState('');
  const [formPrice, setFormPrice] = useState(40);
  const [formUnit, setFormUnit] = useState<ProductUnit>('kg');
  const [formUnitAmount, setFormUnitAmount] = useState('1 kg');
  const [formStock, setFormStock] = useState(10);
  const [formHarvestDate, setFormHarvestDate] = useState('Harvested at Dawn (Today)');
  const [formOrganic, setFormOrganic] = useState(true);
  const [formImageUrl, setFormImageUrl] = useState(VEGETABLES_IMAGE);

  // Radius settings
  const [radiusKm, setRadiusKm] = useState(activeSeller.deliveryRadiusKm || 20);
  const [allowsPickup, setAllowsPickup] = useState(activeSeller.allowsPickup);
  const [pickupTimings, setPickupTimings] = useState(activeSeller.pickupTimings || '7:00 AM – 10:00 AM');
  const [pickupAddress, setPickupAddress] = useState(activeSeller.pickupAddress || activeSeller.address);
  const [gardenName, setGardenName] = useState(activeSeller.gardenName);
  const [terraceSize, setTerraceSize] = useState(activeSeller.terraceSizeSqFt);

  // Filter products for this seller
  const sellerProducts = products.filter((p) => p.sellerId === activeSeller.id);
  const sellerOrders = orders.filter((o) => o.sellerId === activeSeller.id);

  // Metrics
  const activeOrders = sellerOrders.filter(
    (o) => o.status !== 'Delivered' && o.status !== 'Completed' && o.status !== 'Cancelled'
  );
  const completedOrders = sellerOrders.filter(
    (o) => o.status === 'Delivered' || o.status === 'Completed'
  );
  const totalEarnings = completedOrders.reduce((sum, o) => sum + o.subtotal, 0) + 14200; // includes past earnings

  const openAddModal = () => {
    setEditingProductId(null);
    setFormName('');
    setFormCategory('Vegetables');
    setFormDesc('');
    setFormPrice(40);
    setFormUnit('kg');
    setFormUnitAmount('1 kg');
    setFormStock(10);
    setFormHarvestDate('Fresh Harvested Today');
    setFormOrganic(true);
    setFormImageUrl(VEGETABLES_IMAGE);
    setIsProductModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProductId(p.id);
    setFormName(p.name);
    setFormCategory(p.category);
    setFormDesc(p.description);
    setFormPrice(p.price);
    setFormUnit(p.unit);
    setFormUnitAmount(p.unitAmount);
    setFormStock(p.stockQuantity);
    setFormHarvestDate(p.harvestDate);
    setFormOrganic(p.organicCertified);
    setFormImageUrl(p.imageUrl);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingProductId) {
      updateProduct(editingProductId, {
        name: formName,
        category: formCategory,
        description: formDesc,
        price: formPrice,
        unit: formUnit,
        unitAmount: formUnitAmount,
        stockQuantity: formStock,
        harvestDate: formHarvestDate,
        organicCertified: formOrganic,
        imageUrl: formImageUrl,
      });
    } else {
      addProduct({
        sellerId: activeSeller.id,
        sellerName: activeSeller.gardenName,
        sellerCity: activeSeller.city,
        name: formName,
        category: formCategory,
        description: formDesc,
        price: formPrice,
        unit: formUnit,
        unitAmount: formUnitAmount,
        stockQuantity: formStock,
        harvestDate: formHarvestDate,
        organicCertified: formOrganic,
        imageUrl: formImageUrl,
        isAvailable: true,
        featured: false,
      });
    }
    setIsProductModalOpen(false);
  };

  const handleSaveRadiusSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSeller(activeSeller.id, {
      deliveryRadiusKm: radiusKm,
      allowsPickup,
      pickupTimings,
      pickupAddress,
      gardenName,
      terraceSizeSqFt: terraceSize,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner & Switch role hint */}
      <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Store className="w-4 h-4" />
            <span>Terrace Garden Seller Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
            {activeSeller.gardenName}
          </h1>
          <p className="text-xs text-emerald-200/80">
            Managed by {activeSeller.ownerName} · {activeSeller.city} ({activeSeller.address})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={openAddModal}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Fresh Harvest</span>
          </button>
          <button
            onClick={() => setRole('customer')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-medium text-xs rounded-xl border border-white/20 transition-colors"
          >
            Switch to Customer View
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 overflow-x-auto pb-1 text-xs sm:text-sm font-semibold">
        {[
          { id: 'overview', label: 'Sales Overview', icon: DollarSign },
          { id: 'products', label: `My Harvests (${sellerProducts.length})`, icon: Package },
          { id: 'orders', label: `Orders Received (${sellerOrders.length})`, icon: ShoppingBag },
          { id: 'settings', label: 'Delivery Radius & Garden Setup', icon: Compass },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 rounded-t-xl transition-colors flex items-center gap-2 whitespace-nowrap border-b-2 -mb-1 ${
                isActive
                  ? 'border-emerald-800 text-emerald-950 font-bold bg-white'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-800' : 'text-stone-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & STATS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Total Produce Listings</span>
              <div className="text-2xl font-extrabold text-stone-900 tabular-nums">
                {sellerProducts.length}
              </div>
              <span className="text-[11px] text-emerald-700 font-medium">Active in marketplace</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Active Orders</span>
              <div className="text-2xl font-extrabold text-stone-900 tabular-nums">
                {activeOrders.length}
              </div>
              <span className="text-[11px] text-amber-700 font-medium">To be plucked / dispatched</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Completed Deliveries</span>
              <div className="text-2xl font-extrabold text-stone-900 tabular-nums">
                {completedOrders.length + 18}
              </div>
              <span className="text-[11px] text-stone-500">Neighbourhood orders fulfilled</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Total Revenue Earned</span>
              <div className="text-2xl font-extrabold text-stone-950 tabular-nums">
                ₹{totalEarnings}
              </div>
              <span className="text-[11px] text-emerald-700 font-medium">Direct home garden income</span>
            </div>
          </div>

          {/* Quick Overview Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Recent Orders for this Seller */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <h3 className="text-base font-bold text-stone-900 font-display">
                  Incoming Orders to Harvest
                </h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-bold text-emerald-800 hover:underline"
                >
                  Manage All
                </button>
              </div>

              {sellerOrders.length > 0 ? (
                <div className="divide-y divide-stone-100 text-xs">
                  {sellerOrders.slice(0, 3).map((ord) => (
                    <div key={ord.id} className="py-3.5 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-bold text-stone-900">#{ord.id}</span>
                          <span className="text-stone-400 mx-1.5">·</span>
                          <span className="text-stone-600">{ord.customerName}</span>
                          <span className="text-stone-400 mx-1.5">·</span>
                          <span className="text-emerald-800 font-semibold">{ord.distanceKm} KM away</span>
                        </div>
                        <span className="font-extrabold text-stone-900 tabular-nums">
                          ₹{ord.totalAmount}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-stone-500">
                        <span>{ord.items.map((i) => `${i.productName} (x${i.quantity})`).join(', ')}</span>
                        <span className="px-2 py-0.5 rounded-md bg-stone-100 font-medium text-stone-800">
                          {ord.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-500 py-6 text-center">No orders currently pending.</p>
              )}
            </div>

            {/* Configured Radius Snapshot */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <h3 className="text-base font-bold text-stone-900 font-display">
                  Active Delivery Radius
                </h3>
                <button
                  onClick={() => setActiveTab('settings')}
                  className="text-xs font-bold text-emerald-800 hover:underline"
                >
                  Configure
                </button>
              </div>

              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 text-xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">Your Configured Radius:</span>
                  <span className="font-extrabold text-emerald-950 text-sm">{activeSeller.deliveryRadiusKm} KM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">GreenGrow Maximum Allowed:</span>
                  <span className="font-bold text-stone-800">30 KM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">Terrace Self-Pickup:</span>
                  <span className="font-bold text-emerald-900">
                    {activeSeller.allowsPickup ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-stone-500 leading-relaxed">
                Customers residing within {activeSeller.deliveryRadiusKm} KM can place delivery orders. Any customer outside this radius is offered self-pickup if enabled.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: MY PRODUCTS (CRUD) */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-stone-900 font-display">
                Manage Terrace Garden Harvests
              </h2>
              <p className="text-xs text-stone-500">
                Add, edit prices, update stock, or remove listings
              </p>
            </div>
            <button
              onClick={openAddModal}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add Harvest Item</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sellerProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-4/3 bg-stone-100 relative">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 bg-white/90 text-stone-900 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {prod.category}
                    </span>
                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-md">
                      Stock: {prod.stockQuantity}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-stone-900 text-sm line-clamp-1">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-stone-500 line-clamp-2">
                      {prod.description}
                    </p>
                    <div className="pt-2 flex items-baseline justify-between">
                      <span className="text-base font-extrabold text-stone-950 tabular-nums">
                        ₹{prod.price}
                      </span>
                      <span className="text-xs text-stone-500">
                        per {prod.unitAmount}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-stone-50 border-t border-stone-100 flex items-center justify-between text-xs">
                  <button
                    onClick={() => openEditModal(prod)}
                    className="p-1.5 text-stone-600 hover:text-emerald-800 font-semibold flex items-center gap-1"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => deleteProduct(prod.id)}
                    className="p-1.5 text-stone-400 hover:text-rose-600 font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS RECEIVED & STATUS WORKFLOW */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-stone-900 font-display">
              Orders Received From Neighbours
            </h2>
            <p className="text-xs text-stone-500">
              Accept requests, update harvest schedule, and manage fulfillment
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-2xs">
            <div className="divide-y divide-stone-100 text-xs">
              {sellerOrders.map((ord) => (
                <div key={ord.id} className="p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-stone-900 text-sm">
                          #{ord.id}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-900 font-bold text-[11px]">
                          {ord.status}
                        </span>
                        <span className="text-stone-400">·</span>
                        <span className="text-stone-500 font-medium">
                          {ord.fulfillmentType} ({ord.distanceKm} KM)
                        </span>
                      </div>
                      <p className="text-stone-500 text-[11px] mt-0.5">
                        Customer: <strong className="text-stone-800">{ord.customerName}</strong> ({ord.customerPhone})
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-base font-extrabold text-stone-950 tabular-nums block">
                        ₹{ord.totalAmount}
                      </span>
                      <span className="text-[11px] text-stone-400">
                        Payment: {ord.paymentMethod}
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="bg-stone-50 p-3 rounded-xl border border-stone-100 space-y-1">
                    <span className="font-semibold text-stone-700 text-[11px] block">Items to Harvest:</span>
                    <div className="space-y-0.5">
                      {ord.items.map((i, idx) => (
                        <div key={idx} className="flex justify-between text-[11px] text-stone-600">
                          <span>• {i.productName} ({i.unitAmount})</span>
                          <span className="font-semibold text-stone-900">Qty: {i.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions / Status updater */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-stone-500 text-[11px]">Update Harvest Workflow:</span>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => updateOrderStatus(ord.id, 'Seller Confirmed')}
                        className={`px-3 py-1 rounded-lg font-semibold text-[11px] border ${
                          ord.status === 'Seller Confirmed'
                            ? 'bg-emerald-800 text-white border-emerald-800'
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        Confirm Request
                      </button>

                      <button
                        onClick={() => updateOrderStatus(ord.id, 'Harvesting & Packing')}
                        className={`px-3 py-1 rounded-lg font-semibold text-[11px] border ${
                          ord.status === 'Harvesting & Packing'
                            ? 'bg-emerald-800 text-white border-emerald-800'
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        Plucking from Terrace
                      </button>

                      <button
                        onClick={() =>
                          updateOrderStatus(
                            ord.id,
                            ord.fulfillmentType === 'Pickup' ? 'Ready for Pickup' : 'Out for Delivery'
                          )
                        }
                        className={`px-3 py-1 rounded-lg font-semibold text-[11px] border ${
                          ord.status === 'Out for Delivery' || ord.status === 'Ready for Pickup'
                            ? 'bg-emerald-800 text-white border-emerald-800'
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {ord.fulfillmentType === 'Pickup' ? 'Ready for Pickup' : 'Out for Delivery'}
                      </button>

                      <button
                        onClick={() => updateOrderStatus(ord.id, 'Completed')}
                        className="px-3 py-1 rounded-lg font-semibold text-[11px] bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100"
                      >
                        Mark Completed
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DELIVERY RADIUS & GARDEN PROFILE SETTINGS */}
      {activeTab === 'settings' && (
        <div className="max-w-3xl space-y-8">
          <form onSubmit={handleSaveRadiusSettings} className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-stone-900 font-display">
                Delivery Radius &amp; Terrace Profile
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Configure how far you deliver (5 to 30 KM) and set up local rooftop pickup
              </p>
            </div>

            {/* RADIUS CONFIGURATION SLIDER (5 KM to 30 KM) */}
            <div className="p-5 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
                    Your Configured Delivery Radius
                  </label>
                  <span className="text-[11px] text-stone-600">
                    Buyers farther than this will be offered pickup only.
                  </span>
                </div>
                <span className="text-2xl font-extrabold text-emerald-950 tabular-nums">
                  {radiusKm} KM
                </span>
              </div>

              <input
                type="range"
                min={5}
                max={30}
                step={1}
                value={radiusKm}
                onChange={(e) => setRadiusKm(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />

              <div className="flex justify-between text-xs text-stone-500 font-medium">
                <span>5 KM (Strictly immediate neighborhood)</span>
                <span>20 KM (Recommended)</span>
                <span>30 KM (Platform maximum)</span>
              </div>
            </div>

            {/* PICKUP SETTINGS */}
            <div className="space-y-4 pt-4 border-t border-stone-100">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowsPickup}
                  onChange={(e) => setAllowsPickup(e.target.checked)}
                  className="mt-1 accent-emerald-800 w-4 h-4"
                />
                <div>
                  <span className="text-xs font-bold text-stone-900 block">
                    Allow Local Terrace Pickup
                  </span>
                  <span className="text-[11px] text-stone-500">
                    Allow nearby neighbours to come directly to your terrace garden gate to collect fresh produce.
                  </span>
                </div>
              </label>

              {allowsPickup && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-7 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Pickup Timings
                    </label>
                    <input
                      type="text"
                      value={pickupTimings}
                      onChange={(e) => setPickupTimings(e.target.value)}
                      placeholder="e.g. 7:00 AM - 10:00 AM"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Pickup Address / Landmark
                    </label>
                    <input
                      type="text"
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                      placeholder="e.g. Gate 2, Terrace Entrance"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* GARDEN DETAILS */}
            <div className="space-y-4 pt-4 border-t border-stone-100">
              <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                Terrace Garden Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Garden Name
                  </label>
                  <input
                    type="text"
                    value={gardenName}
                    onChange={(e) => setGardenName(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Terrace Area (sq.ft)
                  </label>
                  <input
                    type="number"
                    value={terraceSize}
                    onChange={(e) => setTerraceSize(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl transition-colors shadow-2xs"
              >
                Save Settings
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PRODUCT ADD / EDIT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-[#FAF9F5] rounded-3xl border border-stone-200 w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-5 bg-white border-b border-stone-200 flex items-center justify-between">
              <h3 className="font-bold text-stone-900 text-base font-display">
                {editingProductId ? 'Edit Fresh Harvest Listing' : 'Add New Terrace Harvest'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="text-stone-400 hover:text-stone-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Country Heirloom Tomatoes"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Leafy Greens">Leafy Greens</option>
                    <option value="Plants">Terrace Plants</option>
                    <option value="Seeds & Kits">Seeds &amp; Grow Kits</option>
                    <option value="Organic Compost">Organic Compost</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    min={5}
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Unit Display</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1 kg or 500g or 1 bunch"
                    value={formUnitAmount}
                    onChange={(e) => setFormUnitAmount(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Available Stock Units</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formStock}
                    onChange={(e) => setFormStock(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  Harvest Timing / Schedule
                </label>
                <input
                  type="text"
                  placeholder="e.g. Harvested 6 AM Today or Pluck on Order"
                  value={formHarvestDate}
                  onChange={(e) => setFormHarvestDate(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe your gardening care, soil, zero pesticides..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl"
                />
              </div>

              {/* Photo selector / preview */}
              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  Harvest Photo Preview
                </label>
                <div className="flex gap-2">
                  {[
                    { label: 'Vegetables', url: VEGETABLES_IMAGE },
                    { label: 'Leafy Greens', url: GARDENER_STORY_IMAGE },
                    { label: 'Fruits', url: FRUITS_IMAGE },
                    { label: 'Garden', url: SELLER_GARDEN_IMAGE },
                  ].map((img) => (
                    <button
                      key={img.label}
                      type="button"
                      onClick={() => setFormImageUrl(img.url)}
                      className={`p-1 rounded-xl border text-[10px] font-medium ${
                        formImageUrl === img.url
                          ? 'border-emerald-700 ring-2 ring-emerald-700/30'
                          : 'border-stone-200'
                      }`}
                    >
                      <div className="w-14 h-10 rounded-lg overflow-hidden bg-stone-100 mb-1">
                        <img
                          src={img.url}
                          alt={img.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span>{img.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold"
                >
                  {editingProductId ? 'Update Harvest' : 'Publish Harvest'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
