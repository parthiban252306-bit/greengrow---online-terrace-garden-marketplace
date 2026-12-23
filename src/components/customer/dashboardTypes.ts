import { OrderStatus } from '../../types';

export type CustomerTab =
  | 'overview'
  | 'browse'
  | 'orders'
  | 'cart'
  | 'wishlist'
  | 'profile';

export type NormalizedOrderStage =
  | 'Pending'
  | 'Confirmed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export function getNormalizedOrderStage(status: OrderStatus): NormalizedOrderStage {
  switch (status) {
    case 'Order Placed':
      return 'Pending';
    case 'Seller Confirmed':
    case 'Harvesting & Packing':
      return 'Confirmed';
    case 'Out for Delivery':
    case 'Ready for Pickup':
      return 'Shipped';
    case 'Delivered':
    case 'Completed':
      return 'Delivered';
    case 'Cancelled':
      return 'Cancelled';
    default:
      return 'Pending';
  }
}

export function getOrderStageBadgeClasses(stage: NormalizedOrderStage): string {
  switch (stage) {
    case 'Pending':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Confirmed':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Shipped':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Delivered':
      return 'bg-emerald-100 text-emerald-950 border-emerald-300';
    case 'Cancelled':
      return 'bg-rose-50 text-rose-700 border-rose-200';
  }
}

export function getOrderTrackingStepIndex(status: OrderStatus): number {
  switch (status) {
    case 'Order Placed':
      return 0;
    case 'Seller Confirmed':
    case 'Harvesting & Packing':
      return 1;
    case 'Out for Delivery':
    case 'Ready for Pickup':
      return 2;
    case 'Delivered':
    case 'Completed':
      return 3;
    case 'Cancelled':
      return -1;
    default:
      return 0;
  }
}
