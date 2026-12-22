/**
 * Distance Calculation Service for GreenGrow Marketplace
 * 
 * BUSINESS RULES:
 * - A customer can order products only if the seller is within a maximum 30 KM delivery radius.
 * - Sellers can configure their individual delivery radius from 5 KM to 30 KM.
 * - Distance calculation logic is isolated here for seamless production replacement
 *   with Google Maps Distance Matrix API or backend geospatial queries (PostGIS).
 */

export interface DistanceResult {
  distanceKm: number;
  isDeliveryAvailable: boolean;
  maxRadiusKm: number;
  sellerConfiguredRadiusKm: number;
  deliveryFee: number;
  reason?: string;
  isSimulated: boolean;
}

// Earth radius in kilometers
const EARTH_RADIUS_KM = 6371;

/**
 * Standard Haversine distance formula between two lat/lng coordinates
 */
export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = EARTH_RADIUS_KM * c;
  // Round to 1 decimal place
  return Math.round(d * 10) / 10;
}

/**
 * Evaluates whether delivery is permitted under GreenGrow business rules
 * Rules:
 * 1. Absolute platform maximum radius is 30 KM
 * 2. Seller can set radius between 5 KM and 30 KM
 * 3. Distance must be <= seller's configured radius
 */
export function evaluateDeliveryEligibility(
  customerLat: number,
  customerLng: number,
  sellerLat: number,
  sellerLng: number,
  sellerConfiguredRadiusKm: number = 20
): DistanceResult {
  const rawDistance = calculateHaversineDistance(
    customerLat,
    customerLng,
    sellerLat,
    sellerLng
  );

  // Safeguard seller radius bounds
  const clampedRadius = Math.min(Math.max(sellerConfiguredRadiusKm, 5), 30);
  const ABSOLUTE_MAX_RADIUS = 30;

  // Delivery available only if <= seller's configured radius AND <= 30 KM
  const isDeliveryAvailable = rawDistance <= clampedRadius && rawDistance <= ABSOLUTE_MAX_RADIUS;

  let reason = '';
  if (rawDistance > ABSOLUTE_MAX_RADIUS) {
    reason = `Distance (${rawDistance} KM) exceeds GreenGrow platform limit (30 KM).`;
  } else if (rawDistance > clampedRadius) {
    reason = `Seller delivers up to ${clampedRadius} KM. You are ${rawDistance} KM away.`;
  }

  // Delivery fee tiering
  // 0 - 5 KM: ₹20 (or free above threshold)
  // 5 - 15 KM: ₹35
  // 15 - 30 KM: ₹50
  let deliveryFee = 25;
  if (rawDistance <= 5) {
    deliveryFee = 20;
  } else if (rawDistance <= 15) {
    deliveryFee = 35;
  } else {
    deliveryFee = 50;
  }

  return {
    distanceKm: rawDistance,
    isDeliveryAvailable,
    maxRadiusKm: ABSOLUTE_MAX_RADIUS,
    sellerConfiguredRadiusKm: clampedRadius,
    deliveryFee,
    reason,
    isSimulated: true,
  };
}
