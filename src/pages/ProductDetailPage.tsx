import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Truck,
  Store,
  MapPin,
  Clock,
  ShieldCheck,
  Sprout,
  ArrowLeft,
  Check,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { evaluateDeliveryEligibility } from '../services/distanceService';
import { LocationModal } from '../components/shared/LocationModal';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    products,
    currentUser,
    getSellerById,
    currentLocation,
    addToCart,
    cart,
    isInWishlist,
    toggleWishlist,
  } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

  const product = products.find((p) => p.id === id);
  const seller = product ? getSellerById(product.sellerId) : undefined;
  const galleryImages = product
    ? [product.imageUrl, ...(seller?.gardenPhotos || []).filter((image) => image !== product.imageUrl)]
    : [];
  const activeGalleryImage = selectedGalleryImage && galleryImages.includes(selectedGalleryImage)
    ? selectedGalleryImage
    : galleryImages[0];

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-stone-900">Product Not Found</h2>
        <p className="text-sm text-stone-500">The harvest listing might have ended or been purchased.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const cartItem = cart.find((i) => i.product.id === product.id);

  // Evaluate delivery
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

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    const result = addToCart(product, quantity);
    if (result.success) navigate(currentUser ? '/checkout' : '/auth?redirect=%2Fcheckout');
  };

  const handleToggleWishlist = () => {
    if (!currentUser) {
      const returnToProduct = `/product/${product.id}`;
      navigate(`/auth?redirect=${encodeURIComponent(returnToProduct)}&intent=wishlist&productId=${encodeURIComponent(product.id)}`);
      return;
    }
    toggleWishlist(product.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-emerald-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      {/* Main 2-Column Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Gallery & Story */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative rounded-3xl overflow-hidden bg-stone-100 border border-stone-200 aspect-4/3 shadow-sm">
            <img
              src={activeGalleryImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs text-emerald-950 font-bold text-xs px-3 py-1 rounded-lg shadow-xs">
              {product.category}
            </div>
            {product.organicCertified && (
              <div className="absolute top-4 right-4 bg-emerald-800 text-white font-bold text-xs px-3 py-1 rounded-lg shadow-xs flex items-center gap-1">
                <Sprout className="w-3.5 h-3.5" />
                <span>Zero Pesticides</span>
              </div>
            )}
          </div>
          {galleryImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1" aria-label="Product image gallery">
              {galleryImages.map((image, index) => (
                <button key={image} type="button" onClick={() => setSelectedGalleryImage(image)} aria-label={`Show product image ${index + 1}`} aria-pressed={activeGalleryImage === image} className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${activeGalleryImage === image ? 'border-emerald-700' : 'border-transparent hover:border-emerald-300'}`}>
                  <img src={image} alt="" className="h-full w-full object-cover object-center" />
                </button>
              ))}
            </div>
          )}

          {/* Description & Harvest Details */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200 space-y-4">
            <h3 className="text-base font-bold text-stone-900 font-display">
              About This Fresh Harvest
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-100 text-xs">
              <div className="space-y-1">
                <span className="text-stone-400 block">Harvest Schedule:</span>
                <span className="font-semibold text-stone-800 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  {product.harvestDate}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-stone-400 block">Garden Source:</span>
                <span className="font-semibold text-stone-800">
                  {seller?.terraceSizeSqFt} sq.ft Terrace Plot
                </span>
              </div>
            </div>
          </div>

          {/* Terrace Garden Seller Information */}
          {seller && (
            <div className="bg-white rounded-2xl p-6 border border-stone-200 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Terrace Garden Profile
                  </span>
                  <h3 className="text-lg font-bold text-stone-900 font-display mt-0.5">
                    {seller.gardenName}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Grown with love by {seller.ownerName} · {seller.city}
                  </p>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 font-bold text-xs">
                  ★ {seller.rating} ({seller.reviewCount} reviews)
                </div>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed">
                {seller.gardenDescription}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 bg-stone-50 rounded-xl border border-stone-100 text-xs">
                <div>
                  <span className="text-stone-400 block text-[11px]">Method</span>
                  <span className="font-semibold text-stone-800">{seller.farmingType}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[11px]">Configured Radius</span>
                  <span className="font-semibold text-stone-800">{seller.deliveryRadiusKm} KM</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[11px]">Self Pickup</span>
                  <span className="font-semibold text-emerald-800">
                    {seller.allowsPickup ? 'Permitted' : 'Not offered'}
                  </span>
                </div>
              </div>

              {seller.allowsPickup && (
                <div className="text-xs text-stone-600 flex items-start gap-2 bg-amber-50/70 p-3 rounded-xl border border-amber-200/60">
                  <Store className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-900">Pickup Address &amp; Timings:</span>
                    <p className="text-[11px] text-stone-600 mt-0.5">
                      {seller.pickupAddress} · {seller.pickupTimings}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Sticky Contiguous Purchase Module */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-md space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                <span>By {seller?.gardenName || product.sellerName}</span>
                <span className="font-medium text-emerald-800">Fresh Batch</span>
              </div>
              <h1 className="text-2xl font-bold text-stone-900 font-display">
                {product.name}
              </h1>
            </div>

            {/* Price block */}
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-extrabold text-stone-950 tabular-nums">
                  ₹{product.price}
                </span>
                <span className="text-xs text-stone-500 ml-1.5">
                  / {product.unitAmount}
                </span>
              </div>
              <div className="text-xs text-stone-500">
                Stock: <strong className="text-stone-800">{product.stockQuantity} available</strong>
              </div>
            </div>

            {/* DELIVERY ELIGIBILITY MODULE */}
            <div className="p-4 rounded-2xl border space-y-3 bg-[#FAF9F5] border-stone-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-800" />
                  <span>Delivery Availability</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsLocationModalOpen(true)}
                  className="text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Change ({currentLocation.city})
                </button>
              </div>

              {/* Calculated Distance */}
              <div className="flex items-center justify-between text-xs py-1.5 border-b border-stone-200/80">
                <span className="text-stone-500">Distance to your location:</span>
                <span className="font-bold text-stone-900 tabular-nums">
                  {distanceInfo.distanceKm} KM
                </span>
              </div>

              {/* Status Outcome */}
              {distanceInfo.isDeliveryAvailable ? (
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-emerald-800">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Doorstep Delivery Available</span>
                  </div>
                  <p className="text-[11px] text-emerald-800/80">
                    Distance ({distanceInfo.distanceKm} KM) is within the seller's configured radius ({distanceInfo.sellerConfiguredRadiusKm} KM).
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-xs text-rose-950 space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-rose-800">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Delivery Unavailable at Your Location</span>
                  </div>
                  <p className="text-[11px] text-rose-800/80">
                    {distanceInfo.reason || `You are ${distanceInfo.distanceKm} KM away. Max delivery radius is ${distanceInfo.sellerConfiguredRadiusKm} KM.`}
                  </p>
                  {seller?.allowsPickup && (
                    <div className="pt-1 text-[11px] font-semibold text-emerald-800">
                      ✓ You can still order and choose <strong>Local Terrace Pickup</strong> at checkout!
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quantity Stepper */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">
                Quantity ({product.unit})
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-stone-300 rounded-xl bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-2 text-stone-600 hover:bg-stone-100 font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-sm font-bold text-stone-900 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="px-3.5 py-2 text-stone-600 hover:bg-stone-100 font-bold"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-stone-500">
                  Subtotal: <strong className="text-stone-900 tabular-nums">₹{product.price * quantity}</strong>
                </span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!distanceInfo.isDeliveryAvailable && !seller?.allowsPickup}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm ${
                  !distanceInfo.isDeliveryAvailable && !seller?.allowsPickup
                    ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                    : 'bg-emerald-800 hover:bg-emerald-900 text-white'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {cartItem ? `Update Cart (${cartItem.quantity + quantity})` : 'Add to Cart'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!distanceInfo.isDeliveryAvailable && !seller?.allowsPickup}
                className="w-full rounded-xl border border-emerald-800 bg-white px-4 py-3 text-sm font-bold text-emerald-900 transition-all hover:bg-emerald-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:border-stone-200 disabled:bg-stone-100 disabled:text-stone-400"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={handleToggleWishlist}
                className={`w-full py-2.5 px-4 rounded-xl font-semibold text-xs border transition-colors flex items-center justify-center gap-2 ${
                  isWishlisted
                    ? 'bg-rose-50 border-rose-200 text-rose-700'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Trust badge */}
            <div className="pt-2 text-[11px] text-stone-500 flex items-center gap-2 justify-center border-t border-stone-100">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>100% Home &amp; Terrace Garden Guarantee</span>
            </div>

          </div>
        </div>

      </div>

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </div>
  );
};
