import React, { useEffect, useState } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Check,
  X,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ProfileSectionProps {
  onOpenLocationModal: () => void;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  onOpenLocationModal,
}) => {
  const { currentUser, currentLocation, updateUserProfile } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(
    currentUser?.address || 'Flat 302, Green Meadows Apartment, 5th Cross Road, Anna Nagar'
  );
  const [city, setCity] = useState(currentUser?.city || currentLocation.city);
  const [pincode, setPincode] = useState(currentUser?.pincode || currentLocation.pincode);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setEmail(currentUser.email || '');
      setPhone(currentUser.phone || '');
      setAddress(
        currentUser.address ||
          'Flat 302, Green Meadows Apartment, 5th Cross Road, Anna Nagar'
      );
      setCity(currentUser.city || currentLocation.city);
      setPincode(currentUser.pincode || currentLocation.pincode);
    }
  }, [currentUser, currentLocation]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError('Full name is required.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!address.trim()) {
      setFormError('Delivery address is required.');
      return;
    }

    updateUserProfile({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim() || currentLocation.city,
      pincode: pincode.trim() || currentLocation.pincode,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormError(null);
    setName(currentUser?.name || '');
    setEmail(currentUser?.email || '');
    setPhone(currentUser?.phone || '');
    setAddress(
      currentUser?.address ||
        'Flat 302, Green Meadows Apartment, 5th Cross Road, Anna Nagar'
    );
    setCity(currentUser?.city || currentLocation.city);
    setPincode(currentUser?.pincode || currentLocation.pincode);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Profile Information Card */}
        <div className="xl:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#14422B] text-white flex items-center justify-center text-2xl font-extrabold font-display shadow-xs shrink-0">
                {(name || 'C').charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-stone-900 font-display">
                  {name || 'Customer Account'}
                </h2>
                <p className="text-xs text-stone-500">{email}</p>
                <span className="inline-flex items-center gap-1 mt-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  <ShieldCheck className="w-3 h-3" />
                  Verified Customer
                </span>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1.5 self-start sm:self-center"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>

          {formError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Delivery Address
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-hidden focus:border-emerald-700 focus:bg-white resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs transition-colors inline-flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl text-xs transition-colors inline-flex items-center gap-1.5"
                >
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100 space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-700" />
                  Customer Name
                </span>
                <p className="text-sm font-bold text-stone-900">{name}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100 space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-emerald-700" />
                  Email Address
                </span>
                <p className="text-sm font-bold text-stone-900 break-all">{email}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100 space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-700" />
                  Phone Number
                </span>
                <p className="text-sm font-bold text-stone-900">{phone || 'Not provided'}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100 space-y-1 sm:col-span-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  Delivery Address
                </span>
                <p className="text-sm font-bold text-stone-900">{address}</p>
                <p className="text-xs text-stone-500">
                  {city} {pincode ? `- ${pincode}` : ''}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Delivery Zone Card */}
        <div className="xl:col-span-4 bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-900 font-display">
                Active Delivery Zone
              </h3>
              <p className="text-[11px] text-stone-500">
                Used to calculate 30 KM garden radius
              </p>
            </div>
          </div>

          <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 text-xs space-y-1">
            <p className="font-bold text-stone-900">{currentLocation.name}</p>
            <p className="text-stone-600">
              {currentLocation.city}, {currentLocation.state} · {currentLocation.pincode}
            </p>
            <p className="text-[11px] font-semibold text-emerald-800 pt-1">
              ✓ 30 KM Freshness Radius Active
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenLocationModal}
            className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl transition-colors"
          >
            Change Delivery Location
          </button>
        </div>
      </div>
    </div>
  );
};
