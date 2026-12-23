import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sprout,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TESTIMONIALS } from '../data/mockData';

export const SellerRegisterPage: React.FC = () => {
  const { login } = useApp();
  const navigate = useNavigate();

  const [gardenName, setGardenName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Madurai');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('625020');
  const [terraceSize, setTerraceSize] = useState(800);
  const [farmingType, setFarmingType] = useState<'100% Organic Terrace' | 'Hydroponic & Soil' | 'Natural Raised Beds'>('100% Organic Terrace');
  const [radiusKm, setRadiusKm] = useState(15); // Default 15 KM, max 30 KM
  const [allowsPickup, setAllowsPickup] = useState(true);
  const [pickupTimings, setPickupTimings] = useState('7:00 AM – 10:00 AM');
  const [organicPledgeAccepted, setOrganicPledgeAccepted] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gardenName.trim() || !ownerName.trim()) return;

    login('seller', ownerName, email || 'grower@greengrow.test');
    navigate('/seller-dashboard');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 pb-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
      
      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          <Sprout className="w-4 h-4" />
          <span>Rooftop Grower Onboarding</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-display">
          Turn Your Terrace Garden Into a Micro-Business
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          Sell vegetables, fruits, and leafy greens to neighbours within a custom 5 to 30 KM radius.
          No middle-men, zero listing fees, and same-day payouts.
        </p>
      </div>

      {/* Main Registration Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-8 text-xs">
        
        {/* Step 1: Grower & Garden Identity */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-100 pb-2">
            1. Garden &amp; Grower Profile
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Terrace Garden Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Madurai Green Rooftop Farm"
                value={gardenName}
                onChange={(e) => setGardenName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Grower / Owner Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sundaresan M."
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="sundaresan@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Phone Number (WhatsApp for order alerts) <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98421 77210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Location & Address */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-100 pb-2">
            2. Terrace Location
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                City <span className="text-red-500">*</span>
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              >
                <option value="Madurai">Madurai</option>
                <option value="Chennai">Chennai</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Hyderabad">Hyderabad</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Street Address / Apartment <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 14, 4th Cross Road, Anna Nagar"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Step 3: Terrace Setup & Radius */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-100 pb-2">
            3. Garden Specifications &amp; Delivery Radius
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Terrace Area (sq.ft)
              </label>
              <input
                type="number"
                min={100}
                max={10000}
                value={terraceSize}
                onChange={(e) => setTerraceSize(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Cultivation Method
              </label>
              <select
                value={farmingType}
                onChange={(e) => setFarmingType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              >
                <option value="100% Organic Terrace">100% Organic Terrace (Kitchen compost, Jeevamrutham)</option>
                <option value="Hydroponic & Soil">Hydroponic &amp; Soil Mix</option>
                <option value="Natural Raised Beds">Natural Raised Wooden / Brick Beds</option>
              </select>
            </div>
          </div>

          {/* Delivery Radius Slider */}
          <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-stone-900 block">
                  Configured Delivery Radius
                </span>
                <span className="text-stone-600 text-[11px]">
                  Only customers within this radius can order for doorstep delivery (Max: 30 KM).
                </span>
              </div>
              <span className="text-xl font-extrabold text-emerald-950 tabular-nums">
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
              className="w-full accent-emerald-800"
            />

            <div className="flex justify-between text-[11px] text-stone-500">
              <span>5 KM (Close vicinity)</span>
              <span>15 KM (Moderate)</span>
              <span>30 KM (Platform maximum)</span>
            </div>
          </div>

          {/* Pickup option */}
          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-stone-800">
              <input
                type="checkbox"
                checked={allowsPickup}
                onChange={(e) => setAllowsPickup(e.target.checked)}
                className="accent-emerald-800 rounded"
              />
              <span>Allow neighbours to pick up harvest directly from terrace gate</span>
            </label>
          </div>
        </div>

        {/* Step 4: Organic Pledge */}
        <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={organicPledgeAccepted}
              onChange={(e) => setOrganicPledgeAccepted(e.target.checked)}
              className="mt-0.5 accent-emerald-800"
            />
            <span className="text-stone-700 leading-relaxed">
              <strong>GreenGrow Purity &amp; Freshness Pledge:</strong> I confirm that produce sold through my garden is grown in home containers/beds without synthetic commercial pesticides or chemical wax treatments, and will be harvested fresh upon order confirmation.
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm rounded-xl transition-all shadow-sm"
        >
          Submit Application &amp; Open Seller Dashboard
        </button>

      </form>
      </div>

      <section className="mx-auto w-full max-w-5xl">
        <div className="mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Simple and local</span>
          <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">How GreenGrow Works</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-stone-600">A simple way to share your terrace harvest with nearby customers.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { number: '01', title: 'List your garden harvest', description: 'Add your garden details and share the produce available to your neighbours.', icon: Sprout },
            { number: '02', title: 'Set your delivery radius', description: 'Choose how far you deliver, or let customers collect directly from your garden.', icon: MapPin },
            { number: '03', title: 'Prepare local orders', description: 'Connect with nearby customers and hand over fresh harvests locally.', icon: CheckCircle2 },
          ].map(({ number, title, description, icon: Icon }) => (
            <article key={number} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-widest text-emerald-700">STEP {number}</span><Icon className="h-5 w-5 text-emerald-700" /></div>
              <h3 className="mt-4 font-display text-base font-bold text-stone-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl">
        <div className="mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Real stories</span>
          <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">Customer Testimonials</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((testimonial) => (
            <article key={testimonial.id} className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <div>
                <div className="mb-3 flex gap-1 text-amber-500" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <span key={index}>★</span>)}</div>
                <p className="text-sm italic leading-relaxed text-stone-700">“{testimonial.comment}”</p>
              </div>
              <div className="mt-5 border-t border-stone-100 pt-3"><p className="text-sm font-bold text-stone-900">{testimonial.name}</p><p className="mt-0.5 text-xs text-stone-500">{testimonial.role} · {testimonial.city}</p></div>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
};
