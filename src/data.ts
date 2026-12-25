import type { Shipment } from "./types";

export const shipments: Shipment[] = [
  { id: "SHP-2048", trackingNumber: "OP-8294-1048", customer: "Olivia Rhye", email: "olivia@acme.co", origin: "New York, US", destination: "Austin, US", carrier: "FedEx", status: "In transit", eta: "Today, 4:30 PM", createdAt: "Dec 22, 2026", amount: 248.5, events: [{label:"Order confirmed",location:"New York, US",time:"Dec 22 · 9:14 AM",complete:true},{label:"Picked up",location:"New York, US",time:"Dec 22 · 2:40 PM",complete:true},{label:"In transit",location:"Memphis, US",time:"Dec 24 · 11:20 AM",complete:true},{label:"Out for delivery",location:"Austin, US",time:"Expected today",complete:false}] },
  { id: "SHP-2047", trackingNumber: "OP-8294-1047", customer: "Phoenix Baker", email: "phoenix@acme.co", origin: "Chicago, US", destination: "Denver, US", carrier: "UPS", status: "Delivered", eta: "Delivered Dec 24", createdAt: "Dec 21, 2026", amount: 182.0, events: [{label:"Order confirmed",location:"Chicago, US",time:"Dec 21 · 8:05 AM",complete:true},{label:"Picked up",location:"Chicago, US",time:"Dec 21 · 1:15 PM",complete:true},{label:"In transit",location:"Denver, US",time:"Dec 23 · 6:10 PM",complete:true},{label:"Delivered",location:"Denver, US",time:"Dec 24 · 10:32 AM",complete:true}] },
  { id: "SHP-2046", trackingNumber: "OP-8294-1046", customer: "Lana Steiner", email: "lana@acme.co", origin: "Seattle, US", destination: "Portland, US", carrier: "DHL", status: "Delayed", eta: "Dec 26, 2026", createdAt: "Dec 20, 2026", amount: 96.75, events: [{label:"Order confirmed",location:"Seattle, US",time:"Dec 20 · 10:02 AM",complete:true},{label:"Picked up",location:"Seattle, US",time:"Dec 20 · 4:45 PM",complete:true},{label:"Weather delay",location:"Tacoma, US",time:"Dec 24 · 8:00 AM",complete:true},{label:"Delivery rescheduled",location:"Portland, US",time:"Expected Dec 26",complete:false}] },
  { id: "SHP-2045", trackingNumber: "OP-8294-1045", customer: "Demi Wilkinson", email: "demi@acme.co", origin: "Miami, US", destination: "Atlanta, US", carrier: "FedEx", status: "Processing", eta: "Dec 27, 2026", createdAt: "Dec 24, 2026", amount: 314.2, events: [{label:"Order confirmed",location:"Miami, US",time:"Dec 24 · 11:18 AM",complete:true},{label:"Preparing shipment",location:"Miami, US",time:"In progress",complete:false}] },
  { id: "SHP-2044", trackingNumber: "OP-8294-1044", customer: "Candice Wu", email: "candice@acme.co", origin: "Boston, US", destination: "New York, US", carrier: "UPS", status: "Delivered", eta: "Delivered Dec 23", createdAt: "Dec 19, 2026", amount: 128.4, events: [{label:"Order confirmed",location:"Boston, US",time:"Dec 19 · 9:30 AM",complete:true},{label:"Picked up",location:"Boston, US",time:"Dec 19 · 3:05 PM",complete:true},{label:"Delivered",location:"New York, US",time:"Dec 23 · 2:17 PM",complete:true}] },
  { id: "SHP-2043", trackingNumber: "OP-8294-1043", customer: "Natali Craig", email: "natali@acme.co", origin: "San Diego, US", destination: "Phoenix, US", carrier: "DHL", status: "In transit", eta: "Dec 26, 2026", createdAt: "Dec 22, 2026", amount: 205.0, events: [{label:"Order confirmed",location:"San Diego, US",time:"Dec 22 · 12:30 PM",complete:true},{label:"Picked up",location:"San Diego, US",time:"Dec 22 · 5:45 PM",complete:true},{label:"In transit",location:"Yuma, US",time:"Dec 24 · 7:20 AM",complete:true}] }
];

export const weeklyVolume = [
  { day: "Mon", delivered: 34, created: 18 },
  { day: "Tue", delivered: 42, created: 24 },
  { day: "Wed", delivered: 38, created: 21 },
  { day: "Thu", delivered: 55, created: 29 },
  { day: "Fri", delivered: 48, created: 25 },
  { day: "Sat", delivered: 62, created: 31 },
  { day: "Sun", delivered: 51, created: 27 }
];