import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Compass, ShieldCheck, HeartHandshake, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#14422B] text-emerald-100/90 pt-16 pb-12 border-t border-emerald-950 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-800/60">
          
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 text-white">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight font-display">
                Green<span className="text-emerald-400">Grow</span>
              </span>
            </Link>
            <p className="text-xs text-emerald-200/80 leading-relaxed max-w-sm">
              India’s first dedicated multi-vendor marketplace connecting passionate home terrace gardeners with nearby families. Grow at Home. Sell Online. Buy Fresh.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-emerald-300">
              <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Strict 30 KM maximum delivery radius for uncompromised freshness.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display">
              Browse Harvest
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200/80">
              <li>
                <Link to="/products?category=Vegetables" className="hover:text-white transition-colors">
                  Native Country Vegetables
                </Link>
              </li>
              <li>
                <Link to="/products?category=Fruits" className="hover:text-white transition-colors">
                  Terrace-Grown Fruits
                </Link>
              </li>
              <li>
                <Link to="/products?category=Leafy Greens" className="hover:text-white transition-colors">
                  Fresh Keerai & Greens
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  All Harvest Listings
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Sellers & Community */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display">
              For Terrace Growers
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200/80">
              <li>
                <Link to="/seller-register" className="hover:text-white transition-colors">
                  Register Your Terrace Garden
                </Link>
              </li>
              <li>
                <Link to="/seller-dashboard" className="hover:text-white transition-colors">
                  Seller Dashboard & Radius Setup
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Organic Growing Guidelines
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard" className="hover:text-white transition-colors">
                  Admin Verification Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Cities Covered & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display">
              Active Cities
            </h4>
            <div className="text-xs text-emerald-200/80 space-y-1.5">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Madurai (Anna Nagar, KK Nagar)
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Chennai (T. Nagar, Velachery)
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Coimbatore (R.S. Puram, Gandhipuram)
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Bengaluru (Indiranagar, Koramangala)
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Hyderabad (Jubilee Hills, Gachibowli)
              </p>
            </div>
          </div>
        </div>

        {/* Lower row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-300/70">
          <p>© {new Date().getFullYear()} GreenGrow Technologies India. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Prices in Indian Rupees (₹)</span>
            <span>·</span>
            <span>Local Radius Delivery &amp; Self-Pickup</span>
            <span>·</span>
            <Link to="/about" className="hover:text-white transition-colors">
              Purity &amp; Safety Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
