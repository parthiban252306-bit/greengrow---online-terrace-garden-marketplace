import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  MapPin,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Store,
  Layers,
  Search,
  LayoutDashboard,
} from 'lucide-react';
import { AnimatedGreenGrowLogo } from '../shared/AnimatedGreenGrowLogo';
import { useApp } from '../../context/AppContext';
import { LocationModal } from '../shared/LocationModal';

export const Navbar: React.FC = () => {
  const {
    currentLocation,
    cartItemCount,
    wishlist,
    currentUser,
    currentRole,
    setRole,
    logout,
  } = useApp();

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Banner (Max 1 slim banner per e-commerce guidelines) */}
      <div className="bg-[#14422B] text-emerald-100 text-[11px] sm:text-xs py-1.5 px-4 text-center border-b border-emerald-950 font-medium">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="hidden sm:inline">
            Directly from local terrace gardeners to your kitchen
          </span>
          <span className="mx-auto sm:mx-0">
            🌿 Maximum 30 KM Delivery Radius Ensures Same-Day Peak Freshness
          </span>
          <span className="hidden md:inline text-emerald-300">
            Chemical-Free & Naturally Grown
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="mx-auto flex h-18 w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6 lg:px-8">
          
          {/* ZONE 1: Brand Wordmark (Single text element with green leaf logo) */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-stone-900 group whitespace-nowrap shrink-0"
          >
            <AnimatedGreenGrowLogo variant="dark" mode="breeze" showHalo className="h-10 w-10 shrink-0" />
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-emerald-950 font-display">
                Green<span className="text-emerald-700">Grow</span>
              </span>
              <span className="text-[10px] tracking-wide text-stone-500 font-medium -mt-1 hidden sm:block">
                Terrace Garden Marketplace
              </span>
            </div>
          </Link>

          {/* ZONE 3: Actions Cluster (Location, Search, Cart, Profile) */}
          <div className="flex items-center gap-3 shrink-0">
            
            {/* Quick Search Bar (Desktop) */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative w-72 lg:w-96 xl:w-[440px]">
              <input
                type="text"
                placeholder="Search fresh vegetables, fruits, keerai..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-stone-100 hover:bg-stone-50 border border-stone-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 focus:bg-white transition-all duration-200"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
            </form>

            {/* Location Selector Trigger */}
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-200 hover:border-emerald-300 bg-stone-50/80 hover:bg-white text-xs font-semibold text-stone-800 transition-all duration-200 shadow-2xs max-w-[130px] sm:max-w-[170px] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30"
              title="Change Delivery Location"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="truncate">{currentLocation.name.split(',')[0]}</span>
              <ChevronDown className="w-3 h-3 text-stone-400 shrink-0" />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-stone-600 hover:text-rose-600 hover:bg-stone-100 rounded-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30 hidden sm:flex"
              title="My Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Trigger */}
            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 rounded-xl font-semibold text-xs transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30 border border-emerald-200 shadow-2xs"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-800" />
              <span className="hidden sm:inline">Cart</span>
              {cartItemCount > 0 && (
                <span className="px-1.5 py-0.2 bg-emerald-800 text-white text-[11px] font-bold rounded-full tabular-nums">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Role & User Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-1.5 p-1.5 rounded-xl border border-stone-200 hover:border-emerald-300 text-stone-700 hover:bg-stone-50 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30"
                title="Account & Role Switcher"
              >
                <div className="w-7 h-7 rounded-lg bg-stone-200 text-stone-700 flex items-center justify-center text-xs font-bold">
                  {currentUser ? currentUser.name.charAt(0) : <User className="w-4 h-4" />}
                </div>
                <ChevronDown className="w-3 h-3 text-stone-400" />
              </button>

              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-stone-200 py-2 z-50 text-xs"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-stone-100">
                    <p className="font-bold text-stone-900 truncate">
                      {currentUser?.name || 'Guest User'}
                    </p>
                    <p className="text-stone-500 truncate text-[11px]">
                      {currentUser?.email || 'Not logged in'}
                    </p>
                    <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                      Current: {currentRole}
                    </div>
                  </div>

                  {/* Switch Demo Roles directly */}
                  <div className="px-4 py-2 border-b border-stone-100 bg-stone-50/50">
                    <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider block mb-1">
                      Quick Demo Role Switcher:
                    </span>
                    <div className="grid grid-cols-3 gap-1">
                      <button
                        onClick={() => {
                          setRole('customer');
                          navigate('/customer-dashboard');
                        }}
                        className={`py-1 text-center font-medium rounded-md text-[11px] ${
                          currentRole === 'customer'
                            ? 'bg-emerald-800 text-white font-bold'
                            : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        Customer
                      </button>
                      <button
                        onClick={() => {
                          setRole('seller');
                          navigate('/seller-dashboard');
                        }}
                        className={`py-1 text-center font-medium rounded-md text-[11px] ${
                          currentRole === 'seller'
                            ? 'bg-emerald-800 text-white font-bold'
                            : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        Seller
                      </button>
                      <button
                        onClick={() => {
                          setRole('admin');
                          navigate('/admin-dashboard');
                        }}
                        className={`py-1 text-center font-medium rounded-md text-[11px] ${
                          currentRole === 'admin'
                            ? 'bg-emerald-800 text-white font-bold'
                            : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        Admin
                      </button>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="py-1">
                    <Link
                      to="/customer-dashboard"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-emerald-50/80 text-emerald-900 font-semibold"
                    >
                      <LayoutDashboard className="w-4 h-4 text-emerald-700" />
                      <span>Customer Dashboard</span>
                    </Link>
                    <Link
                      to="/orders"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-stone-700 font-medium"
                    >
                      <ShoppingBag className="w-4 h-4 text-stone-400" />
                      <span>My Orders & Tracking</span>
                    </Link>
                    <Link
                      to="/profile"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-stone-700 font-medium"
                    >
                      <User className="w-4 h-4 text-stone-400" />
                      <span>Customer Profile</span>
                    </Link>
                    <Link
                      to="/seller-dashboard"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-stone-700 font-medium"
                    >
                      <Store className="w-4 h-4 text-emerald-700" />
                      <span>Seller Dashboard</span>
                    </Link>
                    <Link
                      to="/admin-dashboard"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-stone-700 font-medium"
                    >
                      <ShieldCheck className="w-4 h-4 text-stone-400" />
                      <span>Admin Portal</span>
                    </Link>
                  </div>

                  <div className="pt-1 border-t border-stone-100">
                    {currentUser ? (
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-rose-600 hover:bg-rose-50 font-medium"
                      >
                        Sign Out
                      </button>
                    ) : (
                      <Link
                        to="/auth"
                        className="block px-4 py-2 text-emerald-800 font-bold hover:bg-emerald-50"
                      >
                        Sign In / Register
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-stone-600 hover:text-stone-900 lg:hidden rounded-lg hover:bg-stone-100"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <nav aria-label="Shop categories" className="mx-auto hidden w-full max-w-[1440px] items-center justify-center gap-9 border-t border-stone-100 px-4 py-4 text-sm font-semibold text-stone-700 sm:px-6 lg:flex lg:px-8">
          <NavLink to="/" className={({ isActive }) => `whitespace-nowrap transition-colors hover:text-emerald-800 ${isActive ? 'text-emerald-800' : ''}`}>Home</NavLink>
          <NavLink to="/products?category=Vegetables" className="whitespace-nowrap transition-colors hover:text-emerald-800">Vegetables</NavLink>
          <NavLink to="/products?category=Fruits" className="whitespace-nowrap transition-colors hover:text-emerald-800">Fruits</NavLink>
          <NavLink to="/products?category=Leafy Greens" className="whitespace-nowrap transition-colors hover:text-emerald-800">Leafy Greens</NavLink>
          <NavLink to="/products?category=Plants" className="whitespace-nowrap transition-colors hover:text-emerald-800">Terrace Plants</NavLink>
          <NavLink to="/products?category=Seeds%20%26%20Kits" className="whitespace-nowrap transition-colors hover:text-emerald-800">Seeds &amp; Grow Kits</NavLink>
          <NavLink to="/products?category=Organic%20Compost" className="whitespace-nowrap transition-colors hover:text-emerald-800">Organic Compost</NavLink>
          <NavLink to="/about" className="whitespace-nowrap transition-colors hover:text-emerald-800">About Us</NavLink>
        </nav>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-3">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="flex items-center relative">
              <input
                type="text"
                placeholder="Search fresh terrace produce..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-sm bg-stone-100 border border-stone-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-emerald-700"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-2.5 pointer-events-none" />
            </form>

            <div className="flex flex-col space-y-2 text-sm font-semibold text-stone-800 pt-2">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                Home
              </Link>
              <Link
                to="/products?category=Vegetables"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                Vegetables
              </Link>
              <Link
                to="/products?category=Fruits"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                Fruits
              </Link>
              <Link
                to="/products?category=Leafy Greens"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                Leafy Greens
              </Link>
              <Link
                to="/products?category=Plants"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                Terrace Plants
              </Link>
              <Link
                to="/products?category=Seeds%20%26%20Kits"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                Seeds &amp; Grow Kits
              </Link>
              <Link
                to="/products?category=Organic%20Compost"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                Organic Compost
              </Link>
              <Link
                to="/customer-dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 text-emerald-800 font-bold"
              >
                Customer Dashboard
              </Link>
              <Link
                to="/orders"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                My Orders & Tracking
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-800"
              >
                About Us
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Location Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </>
  );
};
