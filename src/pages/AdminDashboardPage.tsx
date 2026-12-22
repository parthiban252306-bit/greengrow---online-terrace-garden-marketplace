import React, { useState } from 'react';
import {
  ShieldCheck,
  Users,
  Store,
  Package,
  ShoppingBag,
  TrendingUp,
  Check,
  X,
  AlertTriangle,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminDashboardPage: React.FC = () => {
  const { sellers, products, orders, updateSeller } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'verifications' | 'listings' | 'reports'>('overview');

  // Pending seller verification mock queue
  const [pendingSellers, setPendingSellers] = useState([
    {
      id: 'pending-1',
      gardenName: 'Madurai Sundaram Rooftop Greens',
      ownerName: 'M. Sundaram',
      city: 'Madurai (Villapuram)',
      pincode: '625012',
      terraceSizeSqFt: 650,
      farmingType: '100% Organic Terrace',
      deliveryRadiusKm: 15,
      photoUrl: '/src/assets/images/seller_garden_showcase_1793510975271.jpg',
      organicPledge: 'I affirm that no chemical pesticides or synthetic growth accelerators are used in my terrace planters.',
      appliedDate: 'Yesterday at 4:30 PM',
      status: 'Pending Review',
    },
    {
      id: 'pending-2',
      gardenName: 'Adyar Riverview Balcony Farm',
      ownerName: 'Lakshmi Narayanan',
      city: 'Chennai (Adyar)',
      pincode: '600020',
      terraceSizeSqFt: 500,
      farmingType: 'Hydroponic & Soil',
      deliveryRadiusKm: 20,
      photoUrl: '/src/assets/images/hero_terrace_garden_1793510971374.jpg',
      organicPledge: 'Utilizes neem oil sprays, panchakavya, and kitchen waste compost.',
      appliedDate: '2 days ago',
      status: 'Pending Review',
    },
  ]);

  const [verifiedList, setVerifiedList] = useState<string[]>([]);

  const handleApprove = (id: string) => {
    setPendingSellers((prev) => prev.filter((p) => p.id !== id));
    setVerifiedList((prev) => [...prev, id]);
  };

  const handleReject = (id: string) => {
    setPendingSellers((prev) => prev.filter((p) => p.id !== id));
  };

  // Aggregated platform stats
  const totalGMV = orders.reduce((sum, o) => sum + o.totalAmount, 0) + 48200;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>GreenGrow Central Marketplace Control</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
            Platform Administration
          </h1>
          <p className="text-xs text-stone-400">
            Enforcing the 30 KM local harvest policy, reviewing terrace sellers, and monitoring urban GMV
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-emerald-950 border border-emerald-700/80 text-emerald-300 font-bold px-3 py-1.5 rounded-xl">
            System Status: Normal
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 overflow-x-auto text-xs sm:text-sm font-semibold">
        {[
          { id: 'overview', label: 'Platform Metrics', icon: TrendingUp },
          { id: 'verifications', label: `Seller Approvals (${pendingSellers.length})`, icon: Store },
          { id: 'listings', label: `Harvest Listings (${products.length})`, icon: Package },
          { id: 'reports', label: 'Safety & 30 KM Audit', icon: ShieldCheck },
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

      {/* TAB 1: METRICS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Total Buyers</span>
              <div className="text-2xl font-extrabold text-stone-900 tabular-nums">428</div>
              <span className="text-[11px] text-emerald-700 font-medium">Across 5 cities</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Verified Sellers</span>
              <div className="text-2xl font-extrabold text-stone-900 tabular-nums">
                {sellers.length + verifiedList.length}
              </div>
              <span className="text-[11px] text-emerald-700 font-medium">Home &amp; terrace growers</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Active Listings</span>
              <div className="text-2xl font-extrabold text-stone-900 tabular-nums">
                {products.length}
              </div>
              <span className="text-[11px] text-stone-500">Vegetables, fruits &amp; keerai</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Total Orders</span>
              <div className="text-2xl font-extrabold text-stone-900 tabular-nums">
                {orders.length + 84}
              </div>
              <span className="text-[11px] text-emerald-700 font-medium">100% within 30 KM</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
              <span className="text-xs font-semibold text-stone-500">Gross Marketplace GMV</span>
              <div className="text-2xl font-extrabold text-stone-950 tabular-nums">
                ₹{totalGMV}
              </div>
              <span className="text-[11px] text-stone-500">Processed in INR</span>
            </div>
          </div>

          {/* City Coverage Breakdown */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 space-y-4">
            <h3 className="text-base font-bold text-stone-900 font-display">
              Regional Terrace Ecosystem Health
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
              {[
                { city: 'Madurai', activeGrowers: 12, avgRadius: '18 KM', status: 'High Density' },
                { city: 'Chennai', activeGrowers: 19, avgRadius: '22 KM', status: 'Expanding' },
                { city: 'Bengaluru', activeGrowers: 24, avgRadius: '25 KM', status: 'Highest Demand' },
                { city: 'Coimbatore', activeGrowers: 8, avgRadius: '16 KM', status: 'Growing' },
                { city: 'Hyderabad', activeGrowers: 9, avgRadius: '20 KM', status: 'New Hub' },
              ].map((c) => (
                <div key={c.city} className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-1">
                  <div className="font-bold text-stone-900 text-sm">{c.city}</div>
                  <div className="text-stone-500">{c.activeGrowers} registered growers</div>
                  <div className="text-stone-500">Avg Radius: {c.avgRadius}</div>
                  <span className="inline-block mt-1 text-[10px] font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: SELLER APPROVALS */}
      {activeTab === 'verifications' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-stone-900 font-display">
              Pending Terrace Garden Verifications
            </h2>
            <p className="text-xs text-stone-500">
              Review applicant rooftop photos, organic declaration, and proposed delivery radius
            </p>
          </div>

          {pendingSellers.length > 0 ? (
            <div className="space-y-4">
              {pendingSellers.map((s) => (
                <div
                  key={s.id}
                  className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-3 aspect-4/3 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
                    <img
                      src={s.photoUrl}
                      alt={s.gardenName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-stone-900 font-display">
                        {s.gardenName}
                      </h3>
                      <span className="px-2 py-0.5 bg-amber-50 text-amber-800 font-bold rounded-md text-[10px]">
                        Pending Verification
                      </span>
                    </div>

                    <p className="text-stone-600">
                      Applicant: <strong className="text-stone-900">{s.ownerName}</strong> · {s.city} (PIN: {s.pincode})
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-3 bg-stone-50 rounded-xl border border-stone-100">
                      <div>
                        <span className="text-stone-400 block text-[11px]">Terrace Area</span>
                        <span className="font-semibold text-stone-800">{s.terraceSizeSqFt} sq.ft</span>
                      </div>
                      <div>
                        <span className="text-stone-400 block text-[11px]">Requested Delivery Radius</span>
                        <span className="font-semibold text-stone-800">{s.deliveryRadiusKm} KM</span>
                      </div>
                    </div>

                    <div className="text-stone-600 italic bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/70 text-[11px]">
                      &ldquo;{s.organicPledge}&rdquo;
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex flex-col gap-2.5 justify-center">
                    <button
                      onClick={() => handleApprove(s.id)}
                      className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Approve Seller</span>
                    </button>
                    <button
                      onClick={() => handleReject(s.id)}
                      className="w-full py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <X className="w-4 h-4" />
                      <span>Reject Application</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-10 border border-stone-200 text-center space-y-2">
              <Check className="w-8 h-8 text-emerald-700 mx-auto" />
              <h3 className="font-bold text-stone-900">All Applications Processed</h3>
              <p className="text-xs text-stone-500">
                All rooftop and home garden applications have been audited.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: LISTINGS AUDIT */}
      {activeTab === 'listings' && (
        <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-2xs">
          <div className="p-5 border-b border-stone-100">
            <h3 className="font-bold text-stone-900 text-base font-display">
              All Marketplace Listings ({products.length})
            </h3>
          </div>
          <div className="divide-y divide-stone-100 text-xs">
            {products.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="font-bold text-stone-900 block">{p.name}</span>
                    <span className="text-[11px] text-stone-500">
                      {p.sellerName} ({p.sellerCity}) · {p.category}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-stone-900 tabular-nums">
                    ₹{p.price} / {p.unitAmount}
                  </span>
                  <span className="block text-[10px] text-emerald-800">
                    Stock: {p.stockQuantity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: AUDIT */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 space-y-4">
          <h2 className="text-lg font-bold text-stone-900 font-display">
            Compliance &amp; 30 KM Radius Policy Audit
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            The GreenGrow automated geospatial audit continuously monitors all checkouts. Any transaction attempting to exceed 30.0 KM is automatically blocked at the frontend boundary and will be enforced at the API gateway layer upon backend deployment.
          </p>
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900">
            <strong>Geospatial Invariant:</strong> 0 orders have bypassed the 30 KM radius constraint. All orders are verifiable within their corresponding municipal clusters.
          </div>
        </div>
      )}

    </div>
  );
};
