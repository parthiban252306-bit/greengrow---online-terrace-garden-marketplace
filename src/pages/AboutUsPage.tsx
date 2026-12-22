import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sprout,
  Compass,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  ArrowRight,
  Sun,
  Truck,
  Store,
} from 'lucide-react';
import { GARDENER_STORY_IMAGE, HERO_IMAGE } from '../data/mockData';

export const AboutUsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 sm:space-y-24">
      
      {/* Hero */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
          The GreenGrow Vision
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 font-display tracking-tight">
          Grow at Home. Sell Online. <br />
          <span className="text-emerald-800">Buy Truly Fresh.</span>
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          GreenGrow was born from a simple observation across Indian cities: thousands of passionate families grow abundant, pesticide-free vegetables and fruits on their rooftop terraces, while neighbours next door purchase wilted produce that traveled 600 kilometers in diesel trucks.
        </p>
      </div>

      {/* 2-Column Split: Story & Photo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
            Why Terrace Gardens?
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
            Restoring the Lost Taste of Native Country Vegetables
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            In cities like Madurai, Chennai, Coimbatore, and Bengaluru, urban rooftops enjoy uninterrupted morning sun and care from dedicated home growers. Using vermicompost, Jeevamrutham, and drip irrigation, terrace gardens yield varieties like thin-skinned naatu thakkali, striped small kathirikai, and fresh amaranth keerai that you simply cannot buy in wholesale supermarkets.
          </p>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            GreenGrow provides the technology layer—similar to Meesho's social multi-vendor marketplace model—enabling every home gardener to list excess harvest in minutes, set their custom delivery radius, and earn sustainable income.
          </p>
        </div>

        <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-stone-200 aspect-4/3 bg-stone-100">
          <img
            src={GARDENER_STORY_IMAGE}
            alt="Passionate Terrace Gardener"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* The 30 KM Invariant */}
      <div className="bg-[#14422B] text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-6">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Core Business Rule</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
            The 30 KM Maximum Delivery Radius
          </h2>
          <p className="text-emerald-100/90 text-xs sm:text-sm leading-relaxed">
            Unlike mass e-commerce platforms that ship produce across state borders via centralized cold rooms, GreenGrow operates on a strict hyper-local radius rule:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-emerald-900/70 p-5 rounded-2xl border border-emerald-700/80 space-y-2">
            <div className="text-xl font-bold text-white font-display">01. Max 30 KM Cap</div>
            <p className="text-xs text-emerald-200/80 leading-relaxed">
              No delivery order is permitted beyond 30 KM. This ensures morning-harvested produce reaches the buyer in 2–3 hours.
            </p>
          </div>

          <div className="bg-emerald-900/70 p-5 rounded-2xl border border-emerald-700/80 space-y-2">
            <div className="text-xl font-bold text-white font-display">02. Seller Configurable</div>
            <p className="text-xs text-emerald-200/80 leading-relaxed">
              Terrace gardeners choose their own comfortable radius between 5 KM and 30 KM according to their transport capacity.
            </p>
          </div>

          <div className="bg-emerald-900/70 p-5 rounded-2xl border border-emerald-700/80 space-y-2">
            <div className="text-xl font-bold text-white font-display">03. Local Rooftop Pickup</div>
            <p className="text-xs text-emerald-200/80 leading-relaxed">
              If a buyer is beyond the delivery radius, they can still place an order and collect directly from the terrace garden gate.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-stone-900 font-display">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-stone-500">
            Everything you need to know about buying and selling on GreenGrow
          </p>
        </div>

        <div className="space-y-4 text-xs">
          {[
            {
              q: 'How does GreenGrow verify distance?',
              a: 'The platform computes precise seller-to-buyer distance (using simulated coordinates in this frontend preview, and Google Maps API in production). If your distance is within the seller radius (up to 30 KM), delivery is active.',
            },
            {
              q: 'Can anyone register as a terrace garden seller?',
              a: 'Yes! Anyone with a home rooftop, balcony, or backyard garden in India can register for free. You only need to verify your terrace garden setup and commit to our chemical-free pledge.',
            },
            {
              q: 'What units can produce be sold in?',
              a: 'Growers can list in Kilograms (kg), grams (e.g. 250g or 500g), or bunches (ideal for mint, coriander, and native keerai varieties).',
            },
            {
              q: 'How does payment work?',
              a: 'Customers can pay via UPI on delivery, Cash on Delivery, or instant online checkout. 100% of the produce value goes to the home gardener.',
            },
          ].map((faq, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1.5"
            >
              <h3 className="font-bold text-stone-900 text-sm">{faq.q}</h3>
              <p className="text-stone-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to action */}
      <div className="text-center py-6">
        <Link
          to="/seller-register"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm rounded-xl transition-all shadow-sm"
        >
          <span>Register Your Terrace Garden Today</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
};
