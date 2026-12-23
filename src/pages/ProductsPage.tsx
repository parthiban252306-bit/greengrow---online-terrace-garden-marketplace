import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, RotateCcw, MapPin, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/shared/ProductCard';
import { ProductCategory } from '../types';
import { evaluateDeliveryEligibility } from '../services/distanceService';
import { LocationModal } from '../components/shared/LocationModal';

export const ProductsPage: React.FC = () => {
  const { products, sellers, currentLocation } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Read search & category from query params
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';
  const initialSeller = searchParams.get('seller') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedSellerId, setSelectedSellerId] = useState<string>(initialSeller);
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(30); // Max 30 KM platform limit
  const [onlyDeliveryAvailable, setOnlyDeliveryAvailable] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'distance' | 'price-asc' | 'price-desc' | 'newest'>('distance');

  // Sync state if searchParams changes
  React.useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
    const search = searchParams.get('search');
    if (search !== null) setSearchQuery(search);
    const seller = searchParams.get('seller');
    if (seller) setSelectedSellerId(seller);
  }, [searchParams]);

  // Filter & Sort
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category
        if (selectedCategory !== 'All' && p.category !== selectedCategory) {
          return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.sellerName.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q);
          if (!matches) return false;
        }

        // Specific seller
        if (selectedSellerId && p.sellerId !== selectedSellerId) {
          return false;
        }

        // Distance & delivery availability calculation
        const seller = sellers.find((s) => s.id === p.sellerId);
        if (seller) {
          const eligibility = evaluateDeliveryEligibility(
            currentLocation.lat,
            currentLocation.lng,
            seller.lat,
            seller.lng,
            seller.deliveryRadiusKm
          );

          if (eligibility.distanceKm > maxDistanceKm) {
            return false;
          }

          if (onlyDeliveryAvailable && !eligibility.isDeliveryAvailable) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        const sellerA = sellers.find((s) => s.id === a.sellerId);
        const sellerB = sellers.find((s) => s.id === b.sellerId);

        const distA = sellerA
          ? evaluateDeliveryEligibility(currentLocation.lat, currentLocation.lng, sellerA.lat, sellerA.lng).distanceKm
          : 999;
        const distB = sellerB
          ? evaluateDeliveryEligibility(currentLocation.lat, currentLocation.lng, sellerB.lat, sellerB.lng).distanceKm
          : 999;

        if (sortBy === 'distance') {
          return distA - distB;
        }
        if (sortBy === 'price-asc') {
          return a.price - b.price;
        }
        if (sortBy === 'price-desc') {
          return b.price - a.price;
        }
        return 0;
      });
  }, [products, sellers, selectedCategory, searchQuery, selectedSellerId, maxDistanceKm, onlyDeliveryAvailable, sortBy, currentLocation]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSelectedSellerId('');
    setMaxDistanceKm(30);
    setOnlyDeliveryAvailable(false);
    setSortBy('distance');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
            Fresh Terrace Harvest Marketplace
          </h1>
          <div className="flex items-center gap-2 text-xs text-stone-500 mt-1">
            <span>Delivering near:</span>
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="font-bold text-emerald-800 underline hover:text-emerald-950 flex items-center gap-1"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{currentLocation.name}</span>
            </button>
            <span className="text-stone-300">·</span>
            <span className="text-emerald-700 font-medium">Max 30 KM Radius Enforced</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search spinach, tomato, lemon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-hidden focus:ring-1 focus:ring-emerald-700 focus:bg-white"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Main Grid with Sidebar Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-2xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="font-bold text-stone-900 text-sm flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-emerald-700" />
                <span>Filters</span>
              </span>
              <button
                onClick={handleResetFilters}
                className="text-xs text-stone-500 hover:text-emerald-800 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                Garden Category
              </label>
              <div className="space-y-1 text-xs">
                {['All', 'Vegetables', 'Fruits', 'Leafy Greens', 'Plants', 'Seeds & Kits', 'Organic Compost'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-colors flex items-center justify-between ${
                      selectedCategory === cat
                        ? 'bg-emerald-50 text-emerald-950 font-bold'
                        : 'text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <Check className="w-3.5 h-3.5 text-emerald-700" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Distance Filter (30 KM Max Rule) */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Distance Radius
                </label>
                <span className="text-xs font-bold text-emerald-800 tabular-nums">
                  Up to {maxDistanceKm} KM
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                step={5}
                value={maxDistanceKm}
                onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-stone-400 mt-1">
                <span>5 KM</span>
                <span>15 KM</span>
                <span>30 KM (Max)</span>
              </div>
            </div>

            {/* Availability Toggle */}
            <div className="pt-2 border-t border-stone-100">
              <label className="flex items-start gap-2 text-xs text-stone-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyDeliveryAvailable}
                  onChange={(e) => setOnlyDeliveryAvailable(e.target.checked)}
                  className="rounded text-emerald-800 focus:ring-emerald-700 mt-0.5 accent-emerald-800"
                />
                <span>Only show items with active doorstep delivery</span>
              </label>
            </div>

            {/* Filter by Seller Garden */}
            <div className="pt-2 border-t border-stone-100">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                Filter By Garden
              </label>
              <select
                value={selectedSellerId}
                onChange={(e) => setSelectedSellerId(e.target.value)}
                className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:ring-1 focus:ring-emerald-700"
              >
                <option value="">All Terrace Gardens</option>
                {sellers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.gardenName} ({s.city})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Product Results */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-stone-200">
            <div className="text-xs text-stone-600 font-medium">
              Showing <strong className="text-stone-900">{filteredProducts.length}</strong> fresh harvest listings
            </div>

            <div className="flex items-center gap-3">
              {/* Mobile Filter Trigger */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden px-3 py-1.5 text-xs font-semibold bg-stone-100 text-stone-700 rounded-lg border border-stone-200 flex items-center gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              {/* Sort By */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-stone-500 hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-stone-50 border border-stone-200 rounded-lg py-1 px-2.5 text-xs font-medium text-stone-800 focus:outline-hidden"
                >
                  <option value="distance">Nearest Garden First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mobile Filter Drawer (Collapsible) */}
          {mobileFilterOpen && (
            <div className="lg:hidden bg-white p-4 rounded-2xl border border-stone-200 space-y-4 text-xs">
              <div>
                <label className="font-bold text-stone-800 block mb-1">Category</label>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Vegetables', 'Fruits', 'Leafy Greens', 'Plants', 'Seeds & Kits', 'Organic Compost'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1 rounded-md border ${
                        selectedCategory === cat
                          ? 'bg-emerald-800 text-white border-emerald-800'
                          : 'bg-stone-50 border-stone-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-stone-800 mb-1">
                  <span>Distance: {maxDistanceKm} KM</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={30}
                  step={5}
                  value={maxDistanceKm}
                  onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                  className="w-full accent-emerald-800"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                <button
                  onClick={handleResetFilters}
                  className="text-stone-500 underline"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="px-4 py-1.5 bg-emerald-800 text-white font-bold rounded-lg"
                >
                  Apply
                </button>
              </div>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-stone-200 space-y-3">
              <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 mx-auto flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-stone-800 font-display">
                No terrace garden harvest found
              </h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                No items matched your current filters or selected 30 KM distance from {currentLocation.name}.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-2 px-4 py-2 bg-emerald-800 text-white text-xs font-semibold rounded-xl hover:bg-emerald-900 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </div>
  );
};
