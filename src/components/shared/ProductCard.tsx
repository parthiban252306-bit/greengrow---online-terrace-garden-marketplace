import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Plus, ShoppingBag, Check, Store } from 'lucide-react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';
import { evaluateDeliveryEligibility } from '../../services/distanceService';
import { DistanceBadge } from './DistanceBadge';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currentUser, currentLocation, getSellerById, addToCart, cart, isInWishlist, toggleWishlist } = useApp();
  const navigate = useNavigate();
  const seller = getSellerById(product.sellerId);

  const cartItem = cart.find((i) => i.product.id === product.id);
  const isWishlisted = isInWishlist(product.id);

  // Calculate distance
  const distanceInfo = seller
    ? evaluateDeliveryEligibility(
        currentLocation.lat,
        currentLocation.lng,
        seller.lat,
        seller.lng,
        seller.deliveryRadiusKm
      )
    : {
        distanceKm: 0,
        isDeliveryAvailable: true,
        maxRadiusKm: 30,
        sellerConfiguredRadiusKm: 20,
        deliveryFee: 25,
        isSimulated: true,
      };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!currentUser) {
      const returnToProduct = `/product/${product.id}`;
      navigate(`/auth?redirect=${encodeURIComponent(returnToProduct)}&intent=wishlist&productId=${encodeURIComponent(product.id)}`);
      return;
    }
    toggleWishlist(product.id);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white/90 shadow-xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative h-48 w-full overflow-hidden bg-stone-100 sm:h-52">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.imageUrl}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges (Subtle, unboxed or minimal) */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          <span className="bg-white/90 backdrop-blur-xs text-emerald-900 text-[11px] font-semibold px-2 py-0.5 rounded-md shadow-xs">
            {product.category}
          </span>
          <button
            type="button"
            onClick={handleWishlist}
            className={`pointer-events-auto rounded-full bg-white/90 p-1.5 shadow-xs backdrop-blur-xs transition-all duration-200 hover:scale-105 active:scale-[0.98] ${
              isWishlisted
                ? 'text-rose-600 bg-rose-50'
                : 'text-stone-500 hover:text-rose-600 hover:bg-white'
            }`}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
            />
          </button>
        </div>

        {/* Harvest status overlay footer */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-2.5 pt-6 text-white text-[11px] flex items-center justify-between">
          <span className="truncate">{product.harvestDate}</span>
          {product.organicCertified && (
            <span className="text-emerald-300 font-medium shrink-0">Chemical-Free</span>
          )}
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Seller & Distance info */}
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
            <span className="truncate max-w-[60%] font-medium text-stone-700">
              {seller?.gardenName || product.sellerName}
            </span>
            <span className="text-stone-300">·</span>
            <span className="text-[11px] font-medium text-stone-600 tabular-nums">
              {distanceInfo.distanceKm} KM
            </span>
          </div>

          {/* Title */}
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="text-sm font-semibold text-stone-900 line-clamp-2 hover:text-emerald-800 transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Delivery Eligibility Strip */}
          <div className="mt-2 pt-2 border-t border-stone-100">
            {distanceInfo.isDeliveryAvailable ? (
              <p className="text-[11px] text-emerald-700 flex items-center gap-1 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                Delivery Available to {currentLocation.city}
              </p>
            ) : (
              <p className="text-[11px] text-amber-700 flex items-center gap-1 font-medium">
                <Store className="w-3 h-3 text-amber-600 shrink-0" />
                Delivery Unavailable ({distanceInfo.distanceKm} KM) · Pickup Only
              </p>
            )}
          </div>
        </div>

        {/* Price & Action */}
        <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-base font-bold text-stone-950 tabular-nums">
              ₹{product.price}
            </div>
            <div className="text-[11px] text-stone-500">
              per {product.unitAmount}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs active:scale-[0.98] ${
              cartItem
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
            : 'bg-emerald-800 hover:bg-emerald-900 text-white'
            }`}
          >
            {cartItem ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[3]" />
                <span>Added ({cartItem.quantity})</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
