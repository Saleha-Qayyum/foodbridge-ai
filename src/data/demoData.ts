/**
 * DEMO DATA — every record in this file is fictional.
 *
 * These records exist so screens work end to end before the FastAPI backend
 * is connected. Any screen rendering them shows the DemoBadge component.
 */
import type { RoleId } from "@/config/roles";
import type {
  ActivityEvent,
  DiscountedOffer,
  Donation,
  DonationRequest,
  NGOProfile,
  OfferOrder,
  User,
} from "@/types/prd";

export interface DemoStat {
  label: string;
  value: string;
  hint: string;
  tone: "coral" | "green" | "saffron";
}

export const DEMO_ACTIVE_RESTAURANT_ID = "demo-rest-1";
export const DEMO_ACTIVE_NGO_ID = "demo-ngo-1";
export const DEMO_ACTIVE_BUYER_ID = "demo-buyer-1";

export const DEMO_RESTAURANTS: User[] = [
  {
    id: "demo-rest-1",
    name: "ABC Restaurant (demo)",
    email: "kitchen@abc-demo.example",
    role: "restaurant",
    organization_name: "ABC Restaurant (demo)",
    location: "Riverside District, Block B",
    latitude: 24.8607,
    longitude: 67.0011,
    is_active: true,
    isDemo: true,
  },
  {
    id: "demo-rest-2",
    name: "Green Ladle Kitchen (demo)",
    email: "team@greenladle-demo.example",
    role: "restaurant",
    organization_name: "Green Ladle Kitchen (demo)",
    location: "Old Town Market Square",
    latitude: 24.8532,
    longitude: 67.0189,
    is_active: true,
    isDemo: true,
  },
];

export const DEMO_NGOS: NGOProfile[] = [
  {
    id: "demo-ngo-1",
    user_id: "user-ngo-1",
    organization_name: "NGO A — Open Plate Collective (demo)",
    accepted_categories: ["Cooked meal", "Bakery", "Produce"],
    capacity: 120,
    availability: true,
    location: "Riverside Community Hall",
    demo_distance_km: 1.8,
    isDemo: true,
  },
  {
    id: "demo-ngo-2",
    user_id: "user-ngo-2",
    organization_name: "Harbour Community Kitchen (demo)",
    accepted_categories: ["Cooked meal", "Packaged", "Beverages"],
    capacity: 50,
    availability: true,
    location: "Old Town Harbour Road",
    demo_distance_km: 3.4,
    isDemo: true,
  },
  {
    id: "demo-ngo-3",
    user_id: "user-ngo-3",
    organization_name: "Dawn Bakery Pantry (demo)",
    accepted_categories: ["Bakery", "Dairy"],
    capacity: 40,
    availability: true,
    location: "East Quarter",
    demo_distance_km: 2.1,
    isDemo: true,
  },
  {
    id: "demo-ngo-4",
    user_id: "user-ngo-4",
    organization_name: "Northside Shelter (demo)",
    accepted_categories: ["Cooked meal", "Bakery", "Produce", "Packaged"],
    capacity: 20,
    availability: false,
    location: "Northside Avenue",
    demo_distance_km: 5.9,
    isDemo: true,
  },
];

export const DEMO_BUYER_PROFILE: User = {
  id: "demo-buyer-1",
  name: "Samira Khan (demo)",
  email: "samira@buyer-demo.example",
  role: "buyer",
  organization_name: "Community Buyer",
  location: "Riverside Campus",
  is_active: true,
  isDemo: true,
};

export const DEMO_DONATIONS: Donation[] = [
  {
    id: "demo-don-1",
    restaurant_id: "demo-rest-1",
    restaurant_name: "ABC Restaurant (demo)",
    food_name: "Vegetable biryani boxes",
    food_category: "Cooked meal",
    quantity: 30,
    unit: "box",
    description: "30 freshly prepared vegetable biryani boxes packed in sealed food containers after lunch service.",
    prepared_at: "2026-12-20T12:30:00Z",
    storage_condition: "Hot-held above 60°C in insulated crates",
    location: "Riverside District, Block B",
    pickup_deadline: "2026-12-20T21:00:00Z",
    status: "available",
    created_at: "2026-12-20T14:00:00Z",
    isDemo: true,
  },
  {
    id: "demo-don-2",
    restaurant_id: "demo-rest-1",
    restaurant_name: "ABC Restaurant (demo)",
    food_name: "Wholewheat flatbreads",
    food_category: "Bakery",
    quantity: 60,
    unit: "piece",
    description: "Baked this afternoon; clean and wrapped in paper sleeves for easy distribution.",
    prepared_at: "2026-12-20T11:00:00Z",
    storage_condition: "Dry room temperature, sealed bags",
    location: "Riverside District, Block B",
    pickup_deadline: "2026-12-20T20:30:00Z",
    status: "requested",
    created_at: "2026-12-20T13:15:00Z",
    isDemo: true,
  },
  {
    id: "demo-don-3",
    restaurant_id: "demo-rest-2",
    restaurant_name: "Green Ladle Kitchen (demo)",
    food_name: "Lentil soup pots",
    food_category: "Cooked meal",
    quantity: 12,
    unit: "litre",
    description: "Hearty red lentil soup ready in two lidded steel containers.",
    prepared_at: "2026-12-20T10:30:00Z",
    storage_condition: "Chilled at 4°C in walk-in fridge",
    location: "Old Town Market Square",
    pickup_deadline: "2026-12-20T19:45:00Z",
    status: "accepted",
    created_at: "2026-12-20T12:00:00Z",
    isDemo: true,
  },
  {
    id: "demo-don-4",
    restaurant_id: "demo-rest-2",
    restaurant_name: "Green Ladle Kitchen (demo)",
    food_name: "Roasted vegetable trays",
    food_category: "Cooked meal",
    quantity: 6,
    unit: "tray",
    description: "Seasoned roasted vegetables prepared for catering overflow.",
    prepared_at: "2026-12-19T14:00:00Z",
    storage_condition: "Chilled below 5°C",
    location: "Old Town Market Square",
    pickup_deadline: "2026-12-19T20:00:00Z",
    status: "distributed",
    created_at: "2026-12-19T15:00:00Z",
    isDemo: true,
  },
];

export const DEMO_REQUESTS: DonationRequest[] = [
  {
    id: "demo-req-1",
    donation_id: "demo-don-2",
    ngo_id: "demo-ngo-1",
    ngo_name: "NGO A — Open Plate Collective (demo)",
    requested_quantity: 60,
    status: "pending",
    note: "Can collect with insulated van before 20:00 UTC.",
    created_at: "2026-12-20T13:40:00Z",
    updated_at: "2026-12-20T13:40:00Z",
    isDemo: true,
  },
  {
    id: "demo-req-2",
    donation_id: "demo-don-3",
    ngo_id: "demo-ngo-2",
    ngo_name: "Harbour Community Kitchen (demo)",
    requested_quantity: 12,
    status: "accepted",
    note: "Pickup volunteer confirmed for 19:00 UTC.",
    created_at: "2026-12-20T12:20:00Z",
    updated_at: "2026-12-20T12:45:00Z",
    isDemo: true,
  },
];

export const DEMO_OFFERS: DiscountedOffer[] = [
  {
    id: "demo-offer-1",
    restaurant_id: "demo-rest-1",
    restaurant_name: "ABC Restaurant (demo)",
    food_name: "Evening spice bowl",
    quantity: 15,
    unit: "bowl",
    original_price: 12,
    offer_price: 4.5,
    currency: "USD",
    available_from: "2026-12-20T18:00:00Z",
    pickup_deadline: "2026-12-20T21:30:00Z",
    status: "active",
    description: "Warm rice and chickpea bowl with roasted vegetables. Separate paid/demo offer.",
    isDemo: true,
  },
  {
    id: "demo-offer-2",
    restaurant_id: "demo-rest-2",
    restaurant_name: "Green Ladle Kitchen (demo)",
    food_name: "Artisan sourdough loaf",
    quantity: 8,
    unit: "loaf",
    original_price: 9,
    offer_price: 3.5,
    currency: "USD",
    available_from: "2026-12-20T17:30:00Z",
    pickup_deadline: "2026-12-20T20:30:00Z",
    status: "active",
    description: "Naturally leavened country loaf baked this morning. Demo offer only.",
    isDemo: true,
  },
];

export const DEMO_ORDERS: OfferOrder[] = [
  {
    id: "demo-order-1",
    offer_id: "demo-offer-1",
    buyer_id: "demo-buyer-1",
    buyer_name: "Samira Khan (demo)",
    quantity: 2,
    status: "confirmed",
    created_at: "2026-12-20T15:10:00Z",
    updated_at: "2026-12-20T15:20:00Z",
    isDemo: true,
  },
];

export const DEMO_ACTIVITY: ActivityEvent[] = [
  {
    id: "act-1",
    timestamp: "2026-12-20T14:00:00Z",
    actor_role: "restaurant",
    actor_name: "ABC Restaurant (demo)",
    action: "Created donation",
    entity_type: "donation",
    entity_id: "demo-don-1",
    detail: "Published 30 boxes of Vegetable biryani boxes as Available.",
    isDemo: true,
  },
  {
    id: "act-2",
    timestamp: "2026-12-20T13:40:00Z",
    actor_role: "ngo",
    actor_name: "NGO A — Open Plate Collective (demo)",
    action: "Submitted request",
    entity_type: "request",
    entity_id: "demo-req-1",
    detail: "Requested 60 pieces of Wholewheat flatbreads.",
    isDemo: true,
  },
  {
    id: "act-3",
    timestamp: "2026-12-20T12:45:00Z",
    actor_role: "restaurant",
    actor_name: "Green Ladle Kitchen (demo)",
    action: "Confirmed recipient",
    entity_type: "donation",
    entity_id: "demo-don-3",
    detail: "Accepted Harbour Community Kitchen (demo) for Lentil soup pots.",
    isDemo: true,
  },
  {
    id: "act-4",
    timestamp: "2026-12-19T20:10:00Z",
    actor_role: "ngo",
    actor_name: "Harbour Community Kitchen (demo)",
    action: "Completed handover",
    entity_type: "donation",
    entity_id: "demo-don-4",
    detail: "Marked Roasted vegetable trays as Distributed.",
    isDemo: true,
  },
];

export const DEMO_ROLE_STATS: Record<RoleId, DemoStat[]> = {
  restaurant: [
    { label: "Total donations", value: "4", hint: "Across demo restaurants", tone: "coral" },
    { label: "Available now", value: "1", hint: "Waiting for an NGO", tone: "green" },
    { label: "Pending NGO requests", value: "1", hint: "Need a response", tone: "saffron" },
    { label: "Completed handovers", value: "1", hint: "Distributed by an NGO", tone: "green" },
  ],
  ngo: [
    { label: "Available donations", value: "1", hint: "Open to request", tone: "green" },
    { label: "Pending requests", value: "1", hint: "Awaiting the restaurant", tone: "saffron" },
    { label: "Accepted donations", value: "1", hint: "Ready to collect", tone: "coral" },
    { label: "Completed collections", value: "1", hint: "Distributed", tone: "green" },
  ],
  buyer: [
    { label: "Active offers", value: "2", hint: "Separate paid/demo items", tone: "coral" },
    { label: "My demo orders", value: "1", hint: "No real payment charged", tone: "saffron" },
  ],
  admin: [
    { label: "Total donations", value: "4", hint: "All demo records", tone: "coral" },
    { label: "Donation requests", value: "2", hint: "Pending or accepted", tone: "saffron" },
    { label: "Completed handovers", value: "1", hint: "Distributed by an NGO", tone: "green" },
    { label: "Active NGOs", value: "3", hint: "Available for matching", tone: "green" },
  ],
};
