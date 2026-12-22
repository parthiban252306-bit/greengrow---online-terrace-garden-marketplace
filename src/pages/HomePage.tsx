import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  Truck,
  Store,
  ShieldCheck,
  MapPin,
  ArrowRight,
  Sparkles,
  Clock,
  Compass,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HERO_IMAGE,
  VEGETABLES_IMAGE,
  FRUITS_IMAGE,
  GARDENER_STORY_IMAGE,
  SELLER_GARDEN_IMAGE,
  TESTIMONIALS,
} from '../data/mockData';
import { ProductCard } from '../components/shared/ProductCard';
import { LocationModal } from '../components/shared/LocationModal';
import { evaluateDeliveryEligibility } from '../services/distanceService';

export const HomePage: React.FC = () => {
  const { currentLocation, products, sellers } = useApp();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const navigate = useNavigate();

  // Featured products
  const featuredProducts = products.filter((p) => p.featured || p.isAvailable).slice(0, 6);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#FAF9F5] pt-6 sm:pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Quiet unboxed location bar */}
              <div className="inline-flex items-center gap-2 text-xs text-stone-600 bg-stone-100/90 py-1.5 px-3 rounded-xl border border-stone-200">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>Showing fresh harvests near</span>
                <button
                  type="button"
                  onClick={() => setIsLocationModalOpen(true)}
                  className="font-bold text-emerald-900 underline hover:text-emerald-700"
                >
                  {currentLocation.name}
                </button>
              </div>

              {/* Display Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl font-extrabold text-stone-950 tracking-tight leading-[1.1] font-display text-balance">
                Fresh From Your <br className="hidden sm:inline" />
                <span className="text-emerald-800">Neighbourhood Gardens</span>
              </h1>

              {/* Tagline & Subtext */}
              <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
                Connect directly with passionate home &amp; terrace growers in your city.
                Vegetables and fruits harvested fresh on order, delivered strictly within a <strong className="text-stone-900 font-semibold">30 KM radius</strong> or ready for personal rooftop pickup.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/products"
                  className="px-6 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm rounded-xl transition-all shadow-sm hover:shadow-md flex items-center gap-2 group"
                >
                  <span>Shop Fresh Produce</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/seller-register"
                  className="px-6 py-3.5 bg-white hover:bg-stone-50 text-stone-800 border border-stone-300 font-semibold text-sm rounded-xl transition-all shadow-2xs hover:border-emerald-300 flex items-center gap-2"
                >
                  <Store className="w-4 h-4 text-emerald-700" />
                  <span>Start Selling From Home</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-stone-200/80 grid grid-cols-3 gap-4 text-stone-700 text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-stone-900 text-sm">30 KM Max</div>
                  <div className="text-stone-500">Strict local radius</div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-bold text-stone-900 text-sm">Sunrise Harvest</div>
                  <div className="text-stone-500">Plucked on order</div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-bold text-stone-900 text-sm">100% Terrace</div>
                  <div className="text-stone-500">Verified home growers</div>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-stone-200 bg-stone-100 aspect-4/3 lg:aspect-4/4.5">
                <img
                  src={HERO_IMAGE}
                  alt="Lush Indian Terrace Garden"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Visual Scrim with Badge */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 mb-1">
                    <Sprout className="w-4 h-4" />
                    <span>Verified Urban Micro-Farm</span>
                  </div>
                  <div className="text-sm font-bold">Anna Nagar Terrace Oasis · Madurai</div>
                  <div className="text-xs text-stone-300 mt-0.5">
                    1,200 sq.ft raised beds · 0 pesticides · Drip irrigated
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 30 KM LOCAL RADIUS PLEDGE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <Compass className="w-4 h-4" />
                <span>The GreenGrow Freshness Rule</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display">
                Why We Strictly Limit Delivery to 30 Kilometers
              </h2>
              <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed">
                Conventional vegetables spend 3 to 5 days in transport trucks and transit warehouses, losing critical nutrients and crispness. At GreenGrow, every order is harvested straight from a neighbour’s rooftop and delivered within your local radius in hours—or ready for pickup!
              </p>
            </div>
            <div className="md:col-span-4 bg-emerald-800/80 rounded-2xl p-5 border border-emerald-700 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-emerald-700/60">
                <span className="text-emerald-200">Max Delivery Radius:</span>
                <span className="font-bold text-white text-sm">30 KM</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-emerald-700/60">
                <span className="text-emerald-200">Seller Configurable:</span>
                <span className="font-bold text-white text-sm">5 KM – 30 KM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-emerald-200">Alternative:</span>
                <span className="font-bold text-emerald-300">Local Terrace Pickup</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE MAIN CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Fresh Harvest
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display mt-1">
              Explore By Garden Category
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 group"
          >
            <span>View All Listings</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Vegetables */}
          <Link
            to="/products?category=Vegetables"
            className="group relative rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-xs hover:shadow-lg transition-all"
          >
            <div className="aspect-4/3 bg-stone-100 overflow-hidden">
              <img
                src={VEGETABLES_IMAGE}
                alt="Terrace Vegetables"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-emerald-800 transition-colors font-display">
                  Home Vegetables
                </h3>
                <span className="text-xs font-medium text-stone-500">
                  Tomatoes, Brinjal, Okra
                </span>
              </div>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Heirloom country varieties grown in containers with organic compost and zero synthetics.
              </p>
            </div>
          </Link>

          {/* Leafy Greens */}
          <Link
            to="/products?category=Leafy Greens"
            className="group relative rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-xs hover:shadow-lg transition-all"
          >
            <div className="aspect-4/3 bg-stone-100 overflow-hidden">
              <img
                src={GARDENER_STORY_IMAGE}
                alt="Terrace Leafy Greens"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-emerald-800 transition-colors font-display">
                  Leafy Greens (Keerai)
                </h3>
                <span className="text-xs font-medium text-stone-500">
                  Amaranth, Palak, Mint
                </span>
              </div>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Tender greens snipped on the morning of delivery, retaining complete iron and mineral richness.
              </p>
            </div>
          </Link>

          {/* Fruits */}
          <Link
            to="/products?category=Fruits"
            className="group relative rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-xs hover:shadow-lg transition-all"
          >
            <div className="aspect-4/3 bg-stone-100 overflow-hidden">
              <img
                src={FRUITS_IMAGE}
                alt="Terrace Fruits"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-emerald-800 transition-colors font-display">
                  Terrace Fruits
                </h3>
                <span className="text-xs font-medium text-stone-500">
                  Papaya, Guava, Lemons
                </span>
              </div>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Naturally tree-ripened in terrace containers without artificial calcium carbide gas ripening.
              </p>
            </div>
          </Link>

        </div>
      </section>

      {/* FEATURED HARVEST GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Fresh Today
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display mt-1">
              Featured Garden Produce
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Simulated distance calculated from <strong className="text-stone-800">{currentLocation.name}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200"
            >
              Change Location ({currentLocation.city})
            </button>
            <Link
              to="/products"
              className="text-xs font-semibold text-stone-700 hover:text-stone-950 px-3 py-1.5 rounded-lg border border-stone-200 bg-white"
            >
              View All ({products.length})
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* VERIFIED TERRACE GARDEN SELLERS NEARBY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Meet The Growers
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display mt-1">
            Nearby Terrace Garden Sellers
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Home gardeners with verified terrace plots, organic practices, and custom delivery radiuses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sellers.map((seller) => {
            const eligibility = evaluateDeliveryEligibility(
              currentLocation.lat,
              currentLocation.lng,
              seller.lat,
              seller.lng,
              seller.deliveryRadiusKm
            );

            return (
              <div
                key={seller.id}
                className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Top info */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-bold text-stone-900 text-base font-display">
                        {seller.gardenName}
                      </h3>
                      <p className="text-xs text-stone-500 mt-0.5">
                        By {seller.ownerName} · {seller.city}
                      </p>
                    </div>
                    <div className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[11px] font-bold shrink-0">
                      ★ {seller.rating} ({seller.reviewCount})
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-2 mb-4 leading-relaxed">
                    {seller.gardenDescription}
                  </p>

                  {/* Metadata */}
                  <div className="space-y-1.5 text-xs text-stone-600 py-3 border-y border-stone-100">
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">Terrace Size:</span>
                      <span className="font-medium text-stone-800">{seller.terraceSizeSqFt} sq.ft</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">Farming Method:</span>
                      <span className="font-medium text-emerald-800">{seller.farmingType}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">Delivery Radius:</span>
                      <span className="font-medium text-stone-800">Up to {seller.deliveryRadiusKm} KM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">Local Pickup:</span>
                      <span className="font-medium text-stone-800">
                        {seller.allowsPickup ? 'Available' : 'No'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status & CTA */}
                <div className="mt-4 pt-3 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-stone-500 block">Distance to you:</span>
                    <span className="text-xs font-bold text-stone-900 tabular-nums">
                      {eligibility.distanceKm} KM ({eligibility.isDeliveryAvailable ? 'Within Radius' : 'Outside Radius'})
                    </span>
                  </div>

                  <Link
                    to={`/products?seller=${seller.id}`}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-stone-100 hover:bg-emerald-50 text-stone-800 hover:text-emerald-900 border border-stone-200 transition-colors"
                  >
                    View Harvests
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW GREENGROW WORKS */}
      <section className="bg-stone-100/70 border-y border-stone-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Simple &amp; Transparent
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display mt-1">
              How GreenGrow Works
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-2">
              Empowering urban terrace gardeners and bringing chemical-free fresh produce to local dining tables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm font-display">
                01
              </div>
              <h3 className="text-base font-bold text-stone-900 font-display">
                Terrace Growers List Harvest
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Homeowners with terrace gardens or balcony plots list excess chemical-free produce, schedule harvest times, and define their delivery radius (5–30 KM).
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm font-display">
                02
              </div>
              <h3 className="text-base font-bold text-stone-900 font-display">
                30 KM Radius Verification
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Customers browse items from nearby growers. The platform verifies buyer-to-seller distance so delicate produce never travels far or sits in transit.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm font-display">
                03
              </div>
              <h3 className="text-base font-bold text-stone-900 font-display">
                Harvest on Order &amp; Handover
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Upon order confirmation, the gardener plucks the vegetables at sunrise. Enjoy prompt doorstep delivery or drop by for a friendly rooftop pickup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BECOME A SELLER PROMO BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-emerald-900 via-[#14422B] to-emerald-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                <Store className="w-4 h-4" />
                <span>Monetize Your Home Garden</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight">
                Have a Terrace Garden? Turn Your Excess Harvest Into Income.
              </h2>
              <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed max-w-2xl">
                Join hundreds of home growers across Madurai, Chennai, Bengaluru, and Coimbatore. You set your price, choose how far you want to deliver (up to 30 KM), or welcome neighbours for easy garden pickups.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/seller-register"
                  className="px-6 py-3 bg-white text-emerald-950 font-bold text-sm rounded-xl hover:bg-emerald-50 transition-colors shadow-sm"
                >
                  Register Your Terrace Garden
                </Link>
                <Link
                  to="/about"
                  className="px-6 py-3 bg-emerald-800/60 hover:bg-emerald-800 text-white font-medium text-sm rounded-xl border border-emerald-600/50 transition-colors"
                >
                  Learn How Sellers Earn
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3 text-xs">
              <div className="font-bold text-sm text-white">Why Sell on GreenGrow?</div>
              <div className="flex items-center gap-2 text-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>0% Listing Fee for the first 6 months</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>You control your delivery radius (5–30 KM)</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct UPI or Cash settlements</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Supportive community of rooftop growers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Real Stories
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display mt-1">
            Loved By Neighbours &amp; Gardeners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col justify-between"
            >
              <p className="text-xs sm:text-sm text-stone-700 italic leading-relaxed mb-6">
                &ldquo;{t.comment}&rdquo;
              </p>
              <div className="pt-4 border-t border-stone-100">
                <div className="font-bold text-stone-900 text-sm">{t.name}</div>
                <div className="text-xs text-stone-500">
                  {t.role} · {t.city}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </div>
  );
};
