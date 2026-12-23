import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Apple,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flower2,
  Leaf,
  PackageCheck,
  Salad,
  ShieldCheck,
  Sprout,
  Store,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HERO_IMAGE,
  VEGETABLES_IMAGE,
  FRUITS_IMAGE,
  GARDENER_STORY_IMAGE,
  SELLER_GARDEN_IMAGE,
} from '../data/mockData';
import { ProductCard } from '../components/shared/ProductCard';
import { LocationModal } from '../components/shared/LocationModal';
import { evaluateDeliveryEligibility } from '../services/distanceService';

export const HomePage: React.FC = () => {
  const { currentLocation, products, sellers } = useApp();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);

  const heroSlides = [
    { image: VEGETABLES_IMAGE, title: <>Fresh Terrace<br />Vegetables</>, description: 'Explore seasonal vegetables grown with care in neighbourhood terrace gardens.', action: 'Shop Vegetables', href: '/products?category=Vegetables' },
    { image: FRUITS_IMAGE, title: <>Naturally Grown<br />Fruits</>, description: 'Find fresh, locally grown fruits picked by gardeners near you.', action: 'Shop Fruits', href: '/products?category=Fruits' },
    { image: GARDENER_STORY_IMAGE, title: <>Fresh Leafy Greens<br />Near You</>, description: 'Browse tender greens and keerai grown in local home gardens.', action: 'Shop Leafy Greens', href: '/products?category=Leafy%20Greens' },
    { image: SELLER_GARDEN_IMAGE, title: <>Bring Home<br />Terrace Plants</>, description: 'Discover plants nurtured by local terrace gardeners for your home garden.', action: 'Shop Terrace Plants', href: '/products?category=Plants' },
    { image: HERO_IMAGE, title: <>Start Growing with<br />Seeds &amp; Grow Kits</>, description: 'Find the essentials to start a small, thriving garden right on your terrace.', action: 'Shop Seeds & Grow Kits', href: '/products?category=Seeds%20%26%20Kits' },
    { image: SELLER_GARDEN_IMAGE, title: <>Feed Your Garden<br />Organic Compost</>, description: 'Explore natural compost and soil care for healthy terrace garden growth.', action: 'Shop Organic Compost', href: '/products?category=Organic%20Compost' },
  ];
  const freshHarvestPicks = products
    .filter((product) => product.isAvailable)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    .slice(0, 8);

  useEffect(() => {
    if (isHeroHovered) return;
    const slideTimer = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(slideTimer);
  }, [isHeroHovered, heroSlides.length]);

  return (
    <div className="space-y-10 pb-8 sm:space-y-14 sm:pb-12">
      {/* 1. Hero Slider and Trust Strip */}
      <section className="space-y-5 sm:space-y-6">
        <div className="relative isolate h-[380px] overflow-hidden bg-stone-800 sm:h-[440px] lg:h-[500px]" onMouseEnter={() => setIsHeroHovered(true)} onMouseLeave={() => setIsHeroHovered(false)}>
          <img key={activeSlide} src={heroSlides[activeSlide].image} alt="Fresh produce from local terrace gardens" className="absolute inset-0 -z-20 h-full w-full object-cover object-center animate-hero-slide" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
          <div className="mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-6 lg:px-8">
            <div key={activeSlide} className="max-w-xl animate-fade-up text-white">
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{heroSlides[activeSlide].title}</h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">{heroSlides[activeSlide].description}</p>
              <Link to={heroSlides[activeSlide].href} className="group mt-7 inline-flex items-center gap-3 rounded-lg bg-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-orange-700">
                {heroSlides[activeSlide].action}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <button aria-label="Previous banner" onClick={() => setActiveSlide((activeSlide + heroSlides.length - 1) % heroSlides.length)} className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-stone-800 shadow transition hover:bg-white active:scale-[0.98]"><ChevronLeft className="h-5 w-5" /></button>
          <button aria-label="Next banner" onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)} className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-stone-800 shadow transition hover:bg-white active:scale-[0.98]"><ChevronRight className="h-5 w-5" /></button>
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">{heroSlides.map((slide, index) => <button key={slide.action} aria-label={`Show banner ${index + 1}`} onClick={() => setActiveSlide(index)} className={`h-2.5 rounded-full transition-all ${activeSlide === index ? 'w-8 bg-emerald-500' : 'w-2.5 bg-white/70 hover:bg-white'}`} />)}</div>
        </div>

        <div className="mx-auto grid max-w-[1440px] animate-fade-up grid-cols-2 gap-3 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {[
            { label: 'Harvested Today', icon: Clock3 },
            { label: '100% Chemical-Free', icon: ShieldCheck },
            { label: 'Within 30 KM Radius', icon: Truck },
            { label: 'Direct from Neighbours', icon: Store },
          ].map(({ label, icon: Icon }) => (
            <div key={label} className="flex min-h-16 items-center justify-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-3 text-center text-xs font-semibold text-emerald-950 sm:text-sm">
              <Icon className="h-5 w-5 shrink-0 text-emerald-700" />{label}
            </div>
          ))}
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="mx-auto w-full max-w-[1440px] animate-fade-up px-4 sm:px-6 lg:px-8">
        <div className="mb-5"><span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Discover GreenGrow</span><h2 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">Shop by Category</h2></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { name: 'Vegetables', subtitle: 'Fresh daily picks', icon: Salad, query: 'Vegetables', tone: 'bg-lime-50 text-lime-800' },
            { name: 'Fruits', subtitle: 'Naturally ripened', icon: Apple, query: 'Fruits', tone: 'bg-orange-50 text-orange-700' },
            { name: 'Leafy Greens', subtitle: 'Tender keerai & herbs', icon: Leaf, query: 'Leafy Greens', tone: 'bg-emerald-50 text-emerald-800' },
            { name: 'Terrace Plants', subtitle: 'Potted & saplings', icon: Flower2, query: 'Plants', tone: 'bg-rose-50 text-rose-700' },
            { name: 'Seeds & Grow Kits', subtitle: 'Starter packs', icon: Sprout, query: 'Seeds & Kits', tone: 'bg-amber-50 text-amber-800' },
            { name: 'Organic Compost', subtitle: 'Soil & manure', icon: PackageCheck, query: 'Organic Compost', tone: 'bg-stone-100 text-stone-700' },
          ].map(({ name, subtitle, icon: Icon, query, tone }, index) => (
            <Link key={name} to={`/products?category=${encodeURIComponent(query)}`} style={{ animationDelay: `${index * 60}ms` }} className="group animate-fade-up flex min-h-28 flex-col items-center justify-center gap-1.5 rounded-2xl border border-stone-200/80 bg-white/90 p-4 text-center shadow-sm backdrop-blur-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md">
              <span className={`grid h-12 w-12 place-items-center rounded-full ${tone}`}><Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" /></span>
              <span className="mt-0.5 text-sm font-bold text-stone-800 group-hover:text-emerald-800">{name}</span>
              <span className="text-[11px] text-stone-500">{subtitle}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Fresh Harvest Picks */}
      <section className="mx-auto w-full max-w-[1440px] animate-fade-up animation-delay-100 px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Picked with care</span>
            <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">Fresh Harvest Picks</h2>
            <p className="mt-1 text-xs text-stone-500">Showing harvests around {currentLocation.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setIsLocationModalOpen(true)} className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:border-emerald-300 hover:text-emerald-800">Change location</button>
            <Link to="/products" className="inline-flex items-center gap-1 rounded-lg bg-emerald-800 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-900">View All <ChevronRight className="h-4 w-4" /></Link>
          </div>
        </div>
        {freshHarvestPicks.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {freshHarvestPicks.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : <p className="rounded-xl border border-stone-200 bg-stone-50 p-6 text-sm text-stone-600">Fresh garden listings will appear here soon.</p>}
      </section>

      {/* 4. Verified Terrace Garden Sellers Nearby */}
      <section className="mx-auto w-full max-w-[1440px] animate-fade-up animation-delay-200 px-4 sm:px-6 lg:px-8">
        <div className="mb-5">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Meet the growers</span>
          <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">Verified Terrace Garden Sellers Nearby</h2>
          <p className="mt-1 text-sm text-stone-600">Local growers, their gardens, and delivery availability around {currentLocation.city}.</p>
        </div>
        {sellers.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sellers.map((seller, index) => {
              const eligibility = evaluateDeliveryEligibility(currentLocation.lat, currentLocation.lng, seller.lat, seller.lng, seller.deliveryRadiusKm);
              return (
                <article key={seller.id} style={{ animationDelay: `${index * 70}ms` }} className="group animate-fade-up flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div><h3 className="flex items-center gap-1.5 font-display text-base font-bold text-stone-900"><Sprout className="h-4 w-4 text-emerald-700 transition-transform duration-300 group-hover:scale-110" />{seller.gardenName}</h3><p className="mt-1 text-xs text-stone-500">By {seller.ownerName} · {seller.city}</p></div>
                      <span className="shrink-0 rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-800">★ {seller.rating} <span className="font-medium text-emerald-700">({seller.reviewCount})</span></span>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-stone-600">{seller.gardenDescription}</p>
                    <div className="mt-4 space-y-2 border-y border-stone-100 py-3 text-xs">
                      <div className="flex justify-between gap-3"><span className="text-stone-500">Garden size</span><span className="font-semibold text-stone-800">{seller.terraceSizeSqFt} sq.ft</span></div>
                      <div className="flex justify-between gap-3"><span className="text-stone-500">Growing method</span><span className="text-right font-semibold text-emerald-800">{seller.farmingType}</span></div>
                      <div className="flex justify-between gap-3"><span className="text-stone-500">Delivery range</span><span className="font-semibold text-stone-800">Up to {seller.deliveryRadiusKm} KM</span></div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div><span className="block text-[11px] text-stone-500">{eligibility.distanceKm} KM from you</span><span className={`text-xs font-bold ${eligibility.isDeliveryAvailable ? 'text-emerald-700' : 'text-amber-700'}`}>{eligibility.isDeliveryAvailable ? 'Delivery available' : 'Outside delivery radius'}</span></div>
                    <Link to={`/products?seller=${seller.id}`} className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-800 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900">View Harvests</Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : <p className="rounded-xl border border-stone-200 bg-stone-50 p-6 text-sm text-stone-600">Verified local gardens will appear here.</p>}
      </section>

      <LocationModal isOpen={isLocationModalOpen} onClose={() => setIsLocationModalOpen(false)} />
    </div>
  );
};

