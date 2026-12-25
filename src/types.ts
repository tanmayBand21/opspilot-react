export type ShipmentStatus = "In transit" | "Delivered" | "Delayed" | "Processing";

export interface Shipment {
  id: string;
  trackingNumber: string;
  customer: string;
  email: string;
  origin: string;
  destination: string;
  carrier: string;
  status: ShipmentStatus;
  eta: string;
  createdAt: string;
  amount: number;
  events: { label: string; location: string; time: string; complete: boolean }[];
}