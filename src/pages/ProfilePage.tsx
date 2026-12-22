import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Store, LayoutDashboard } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProfilePage: React.FC = () => {
  const { currentUser, currentLocation, setRole, updateUserProfile } = useApp();
  const [name, setName] = useState(currentUser?.name || 'Sathish Kumar');
  const [email, setEmail] = useState(currentUser?.email || 'sathish050405@gmail.com');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 98401 23456');
  const [address, setAddress] = useState(
    currentUser?.address || 'Flat 302, Green Meadows Apartment, 5th Cross Road, Anna Nagar'
  );

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
      setPhone(currentUser.phone || '');
      setAddress(
        currentUser.address ||
          'Flat 302, Green Meadows Apartment, 5th Cross Road, Anna Nagar'
      );
    }
  }, [currentUser]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
            Customer Profile &amp; Preferences
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Manage your account information, default delivery address, and marketplace mode
          </p>
        </div>

        <Link
          to="/customer-dashboard"
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl text-xs font-bold transition-colors self-start"
        >
          <LayoutDashboard className="w-4 h-4 text-emerald-700" />
          <span>Open Customer Dashboard</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Profile Card */}
        <div className="md:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-800 text-white flex items-center justify-center text-xl font-bold font-display shadow-xs">
              {name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900 font-display">{name}</h2>
              <p className="text-xs text-stone-500">{email}</p>
              <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                Verified Customer
              </span>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Delivery Address
              </label>
              <textarea
                rows={2}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-800 text-white font-bold rounded-xl text-xs hover:bg-emerald-900 transition-colors"
              >
                Save Profile Changes
              </button>
            </div>
          </form>
        </div>

        {/* Right: Default Location & Quick Switch */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-stone-900 font-display flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-800" />
              <span>Current Delivery Zone</span>
            </h3>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 text-xs space-y-1">
              <div className="font-bold text-stone-900">{currentLocation.name}</div>
              <div className="text-stone-500">
                {currentLocation.city}, {currentLocation.state} - {currentLocation.pincode}
              </div>
              <div className="text-[11px] text-emerald-800 font-medium pt-1">
                ✓ 30 KM radius active for fresh terrace deliveries
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-3">
            <h3 className="text-sm font-bold text-stone-900 font-display">
              Grow Your Own Terrace Harvest?
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              You can easily register your rooftop garden and switch roles at any time.
            </p>
            <button
              onClick={() => setRole('seller')}
              className="w-full py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs rounded-xl border border-emerald-200 transition-colors flex items-center justify-center gap-2"
            >
              <Store className="w-4 h-4" />
              <span>Switch to Seller Dashboard</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
