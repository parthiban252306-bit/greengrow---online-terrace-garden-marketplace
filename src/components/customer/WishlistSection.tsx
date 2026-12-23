import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, Zap, Sprout, Truck, Store } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { evaluateDeliveryEligibility } from '../../services/distanceService';
import { CustomerTab } from './dashboardTypes';

interface WishlistSectionProps {
  onNavigateTab: (tab: CustomerTab) => void;
}

export const WishlistSection: React.FC<WishlistSectionProps> = ({ onNavigateTab }) => {
  const {
    wishlist,
    products,
    sellers,
    currentLocation,
    toggleWishlist,
    addToCart,
    cart,
  } = useApp();
  const navigate = useNavigate();

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleBuyNow = (product: Product) => {
    const inCart = cart.find((i) => i.product.id === product.id);
    if (inCart) {
      navigate('/checkout');
      return;
    }
    const res = addToCart(product, 1);
    if (res.success) {
      navigate('/checkout');
    }
  };

  if (wishlistedProducts.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-stone-900 font-display">
          Your Wishlist is Empty
        </h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
          Save your favorite seasonal vegetables, terrace fruits, and organic keerai for quick reordering.
        </p>
        <button
          type="button"
          onClick={() => onNavigateTab('browse')}
          className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-2"
        >
          <Sprout className="w-4 h-4" />
          <span>Explore Fresh Harvests</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-stone-900 font-display">
            Saved Wishlist ({wishlistedProducts.length})
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Your favorite gardening products ready to add to cart or remove anytime
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigateTab('browse')}
          className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl text-xs font-bold transition-colors"
        >
          + Discover More
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {wishlistedProducts.map((product) => {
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

          return (
            <div
              key={product.id}
              className="group bg-white rounded-3xl border border-emerald-100 hover:border-emerald-300 shadow-2xs hover:shadow-md transition-all flex flex-col overflow-hidden"
            >
              <div className="relative aspect-4/3 bg-stone-100 overflow-hidden">
                <Link to={`/product/${product.id}`} className="block w-full h-full">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <span className="absolute top-3 left-3 bg-white/95 text-emerald-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-xs">
                  {product.category}
                </span>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/95 text-rose-600 hover:bg-rose-50 shadow-xs transition-colors"
                  title="Remove from Wishlist"
                  aria-label="Remove from Wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-emerald-800 truncate">
                      {seller?.gardenName || product.sellerName}
                    </span>
                    <span className="text-stone-500 tabular-nums shrink-0">
                      {distanceInfo.distanceKm} KM
                    </span>
                  </div>

                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-sm font-bold text-stone-900 hover:text-emerald-800 transition-colors line-clamp-1 font-display">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="pt-1">
                    {distanceInfo.isDeliveryAvailable ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                        <Truck className="w-3 h-3" />
                        Delivery Available
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700">
                        <Store className="w-3 h-3" />
                        Local Pickup Only
                      </span>
                    )}
                  </div>
                </div>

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
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="text-[11px] font-semibold text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1)}
                      className="py-2 px-3 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBuyNow(product)}
                      className="py-2 px-3 rounded-xl text-xs font-bold bg-emerald-800 hover:bg-emerald-900 text-white flex items-center justify-center gap-1.5 transition-colors"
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
    </div>
  );
};
