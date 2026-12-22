import React, { useState } from 'react';
import { MapPin, Check, X, Compass, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PRESET_LOCATIONS } from '../../data/mockData';
import { UserLocation } from '../../types';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({ isOpen, onClose }) => {
  const { currentLocation, setCurrentLocation, setCustomLocation } = useApp();
  const [customLocality, setCustomLocality] = useState('');
  const [customCity, setCustomCity] = useState('');
  const [customPincode, setCustomPincode] = useState('');
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');

  if (!isOpen) return null;

  const handleSelectPreset = (loc: UserLocation) => {
    setCurrentLocation(loc);
    onClose();
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCity.trim()) return;
    setCustomLocation(
      customLocality.trim() || 'Central',
      customCity.trim(),
      customPincode.trim() || '625001'
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF9F5] border border-stone-200 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-100">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900 font-display">
                Select Your Delivery Location
              </h3>
              <p className="text-xs text-stone-500">
                To calculate 30 KM radius eligibility for fresh terrace harvests
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notice on 30 KM rule */}
        <div className="px-6 py-3 bg-emerald-50/80 border-b border-emerald-100/80 text-emerald-900 text-xs flex items-center gap-2">
          <Compass className="w-4 h-4 shrink-0 text-emerald-700" />
          <span>
            <strong>Simulated GPS Distance:</strong> You can only order fresh home-harvested produce if the terrace garden is within a 30 KM radius.
          </span>
        </div>

        {/* Tab switch */}
        <div className="px-6 pt-4 pb-2 flex gap-2 border-b border-stone-200 bg-white">
          <button
            type="button"
            onClick={() => setActiveTab('presets')}
            className={`pb-2.5 text-sm font-semibold transition-colors border-b-2 ${
              activeTab === 'presets'
                ? 'border-emerald-700 text-emerald-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Popular Neighborhoods
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('custom')}
            className={`pb-2.5 text-sm font-semibold transition-colors border-b-2 ${
              activeTab === 'custom'
                ? 'border-emerald-700 text-emerald-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Enter Custom Pincode / Area
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {activeTab === 'presets' ? (
            <div className="space-y-2">
              {PRESET_LOCATIONS.map((loc) => {
                const isSelected = currentLocation.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => handleSelectPreset(loc)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-50/70 border-emerald-600 text-emerald-950 ring-1 ring-emerald-600/30'
                        : 'bg-white border-stone-200 hover:border-emerald-300 text-stone-800 hover:bg-stone-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <MapPin
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isSelected ? 'text-emerald-700' : 'text-stone-400'
                        }`}
                      />
                      <div>
                        <div className="text-sm font-semibold">{loc.name}</div>
                        <div className="text-xs text-stone-500 mt-0.5">
                          {loc.city}, {loc.state} · Pincode: {loc.pincode}
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  Locality / Street Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mattuthavani or Anna Nagar"
                  value={customLocality}
                  onChange={(e) => setCustomLocality(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:outline-hidden focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Madurai, Chennai"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:outline-hidden focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 625020"
                    value={customPincode}
                    onChange={(e) => setCustomPincode(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:outline-hidden focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/70 text-xs text-amber-900 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  Frontend demo: coordinates are mapped automatically to simulate seller-to-buyer distances.
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
              >
                Apply Location
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
