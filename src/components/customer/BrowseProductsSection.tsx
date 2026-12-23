import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  Check,
  Zap,
  RotateCcw,
  Truck,
  Store,
  Sprout,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { evaluateDeliveryEligibility } from '../../services/distanceService';

const CATEGORIES = ['All', 'Vegetables', 'Fruits', 'Leafy Greens', 'Plants', 'Seeds & Kits', 'Organic Compost'] as const;

export const BrowseProductsSection: React.FC = () => {
  const {
    products,
    sellers,
    currentLocation,
    addToCart,
    cart,
    isInWishlist,
    toggleWishlist,
  } = useApp();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'distance' | 'price-asc' | 'price-desc'>('distance');
  const [deliveryOnly, setDeliveryOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (!p.isAvailable) return false;
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.sellerName.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q);
          if (!matches) return false;
        }

        const seller = sellers.find((s) => s.id === p.sellerId);
        if (seller && deliveryOnly) {
          const eligibility = evaluateDeliveryEligibility(
            currentLocation.lat,
            currentLocation.lng,
            seller.lat,
            seller.lng,
            seller.deliveryRadiusKm
          );
          if (!eligibility.isDeliveryAvailable) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;

        const sellerA = sellers.find((s) => s.id === a.sellerId);
        const sellerB = sellers.find((s) => s.id === b.sellerId);
        const distA = sellerA
          ? evaluateDeliveryEligibility(
              currentLocation.lat,
              currentLocation.lng,
              sellerA.lat,
              sellerA.lng
            ).distanceKm
          : 999;
        const distB = sellerB
          ? evaluateDeliveryEligibility(
              currentLocation.lat,
              currentLocation.lng,
              sellerB.lat,
              sellerB.lng
            ).distanceKm
          : 999;
        return distA - distB;
      });
  }, [products, sellers, selectedCategory, searchQuery, sortBy, deliveryOnly, currentLocation]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('distance');
    setDeliveryOnly(false);
  };

  const handleBuyNow = (product: Product) => {
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
      navigate('/checkout');
      return;
    }
    const result = addToCart(product, 1);
    if (result.success) {
      navigate('/checkout');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-stone-900 font-display">
              Browse Terrace Garden Harvests
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Fresh produce from verified local growers near {currentLocation.name}
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search tomatoes, keerai, lemon..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 bg-emerald-50/40 border border-emerald-200/80 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 focus:bg-white transition-all"
            />
            <Search className="w-4 h-4 text-emerald-700/70 absolute left-3 top-2.5" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills + Sort & Delivery Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-800 text-white shadow-2xs'
                    : 'bg-emerald-50/70 text-emerald-950 hover:bg-emerald-100 border border-emerald-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 text-stone-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={deliveryOnly}
                onChange={(e) => setDeliveryOnly(e.target.checked)}
                className="rounded accent-emerald-800"
              />
              <span>Delivery available only</span>
            </label>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'distance' | 'price-asc' | 'price-desc')}
              className="bg-stone-50 border border-stone-200 rounded-xl py-1.5 px-3 text-xs font-semibold text-stone-800 focus:outline-hidden focus:border-emerald-600"
            >
              <option value="distance">Nearest Garden First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between px-1 text-xs text-stone-600">
        <span>
          Showing <strong className="text-stone-900">{filteredProducts.length}</strong> fresh
          terrace products
        </span>
        {(searchQuery || selectedCategory !== 'All' || deliveryOnly) && (
          <button
            type="button"
            onClick={handleReset}
            className="text-emerald-800 font-semibold hover:underline inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset filters
          </button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">
            <Sprout className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-stone-900 font-display">
            No matching terrace products found
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Try clearing your search query, switching categories, or turning off the delivery-only filter.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl transition-colors"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProducts.map((product) => {
            const seller = sellers.find((s) => s.id === product.sellerId);
            const distanceInfo = seller
              ? evaluateDeliveryEligibility(
                  currentLocation.lat,
                  currentLocation.lng,
                  seller.lat,
                  seller.lng,
                  seller.deliveryRadiusKm
                )
              : { distanceKm: 0, isDeliveryAvailable: true };

            const cartItem = cart.find((i) => i.product.id === product.id);
            const wishlisted = isInWishlist(product.id);

            return (
              <div
                key={product.id}
                className="group bg-white rounded-3xl border border-emerald-100 hover:border-emerald-300 shadow-2xs hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden"
              >
                {/* Product Image */}
                <div className="relative aspect-4/3 bg-stone-100 overflow-hidden">
                  <Link to={`/product/${product.id}`} className="block w-full h-full">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="bg-white/95 backdrop-blur-xs text-emerald-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-xs">
                      {product.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className={`pointer-events-auto p-2 rounded-full backdrop-blur-xs transition-all shadow-xs ${
                        wishlisted
                          ? 'bg-rose-50 text-rose-600'
                          : 'bg-white/95 text-stone-500 hover:text-rose-600'
                      }`}
                      title={wishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
                    >
                      <Heart
                        className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-3 py-2.5 text-white text-[11px] flex items-center justify-between">
                    <span className="truncate">{product.harvestDate}</span>
                    {product.organicCertified && (
                      <span className="text-emerald-300 font-semibold shrink-0 ml-2">
                        100% Organic
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-emerald-800 truncate">
                        {seller?.gardenName || product.sellerName}
                      </span>
                      <span className="text-stone-500 font-medium shrink-0 tabular-nums">
                        {distanceInfo.distanceKm} KM
                      </span>
                    </div>

                    <Link to={`/product/${product.id}`} className="block">
                      <h3 className="text-sm font-bold text-stone-900 hover:text-emerald-800 transition-colors line-clamp-1 font-display">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="pt-1">
                      {distanceInfo.isDeliveryAvailable ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                          <Truck className="w-3 h-3" />
                          Doorstep delivery available
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700">
                          <Store className="w-3 h-3" />
                          Local terrace pickup only
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price & Dual Action Buttons */}
                  <div className="pt-3 border-t border-stone-100 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-lg font-extrabold text-stone-950 tabular-nums">
                          ₹{product.price}
                        </span>
                        <span className="text-[11px] text-stone-500 ml-1">
                          / {product.unitAmount}
                        </span>
                      </div>
                      <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {product.stockQuantity} in stock
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(product, 1)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          cartItem
                            ? 'bg-emerald-100 text-emerald-950 border border-emerald-300'
                            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200'
                        }`}
                      >
                        {cartItem ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[2.5]" />
                            <span>In Cart ({cartItem.quantity})</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleBuyNow(product)}
                        className="py-2 px-3 rounded-xl text-xs font-bold bg-emerald-800 hover:bg-emerald-900 text-white flex items-center justify-center gap-1.5 transition-all shadow-2xs"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Buy Now</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
