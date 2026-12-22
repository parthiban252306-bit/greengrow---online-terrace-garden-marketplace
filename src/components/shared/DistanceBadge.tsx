import React from 'react';
import { Truck, MapPin, Store } from 'lucide-react';
import { DistanceResult } from '../../services/distanceService';

interface DistanceBadgeProps {
  distanceInfo: DistanceResult;
  allowsPickup?: boolean;
  className?: string;
  compact?: boolean;
}

export const DistanceBadge: React.FC<DistanceBadgeProps> = ({
  distanceInfo,
  allowsPickup = true,
  className = '',
  compact = false,
}) => {
  const { distanceKm, isDeliveryAvailable, sellerConfiguredRadiusKm } = distanceInfo;

  if (compact) {
    return (
      <div className={`text-xs flex items-center gap-1.5 ${className}`}>
        <span className="font-medium text-stone-700">{distanceKm} KM</span>
        <span className="text-stone-300">·</span>
        {isDeliveryAvailable ? (
          <span className="text-emerald-700 font-medium">Delivery OK</span>
        ) : allowsPickup ? (
          <span className="text-amber-700 font-medium">Pickup Only</span>
        ) : (
          <span className="text-rose-700 font-medium">Out of Reach</span>
        )}
      </div>
    );
  }

  return (
    <div className={`text-xs space-y-1 ${className}`}>
      <div className="flex items-center gap-1.5 text-stone-600">
        <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
        <span>
          <strong className="text-stone-900">{distanceKm} KM</strong> from your location
        </span>
        <span className="text-stone-300">/</span>
        <span className="text-stone-500">Max radius: {sellerConfiguredRadiusKm} KM</span>
      </div>

      <div className="flex items-center gap-2 pt-0.5">
        {isDeliveryAvailable ? (
          <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
            <Truck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Delivery Available (within {sellerConfiguredRadiusKm} KM)</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-rose-700 font-medium flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-rose-500" />
              Delivery Unavailable (&gt;{sellerConfiguredRadiusKm} KM)
            </span>
            {allowsPickup && (
              <span className="text-stone-600 flex items-center gap-1">
                <Store className="w-3.5 h-3.5 text-amber-600" />
                Local Pickup Available
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
