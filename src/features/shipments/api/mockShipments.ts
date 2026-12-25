import { shipments } from "../../../data";
import type { Shipment } from "../../../types";

// This service imitates a network request while keeping all data local.
export async function getShipments(): Promise<Shipment[]> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return shipments.map((shipment) => ({
    ...shipment,
    events: shipment.events.map((event) => ({ ...event }))
  }));
}
