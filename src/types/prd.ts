/**
 * FoodBridge AI — PRD v1.0 entity & status contracts.
 * All API-facing field names use snake_case per PRD Section 11.
 */

export type UserRole = "restaurant" | "ngo" | "buyer" | "admin";

export type FoodCategory =
  | "Cooked meal"
  | "Bakery"
  | "Produce"
  | "Packaged"
  | "Beverages"
  | "Dairy";

export const FOOD_CATEGORIES: FoodCategory[] = [
  "Cooked meal",
  "Bakery",
  "Produce",
  "Packaged",
  "Beverages",
  "Dairy",
];

/** PRD Section 12 — Donation status lifecycle (separate from Offers/Orders). */
export type DonationStatus =
  | "available"
  | "requested"
  | "accepted"
  | "ready_for_pickup"
  | "picked_up"
  | "distributed"
  | "rejected"
  | "cancelled"
  | "expired";

export type DonationRequestStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "cancelled";

/** PRD Section 12 — Discounted Offer / Order status lifecycle (P1). */
export type OfferStatus = "active" | "reserved" | "completed" | "cancelled" | "expired";

export type OrderStatus =
  | "reserved"
  | "confirmed"
  | "ready_for_pickup"
  | "completed"
  | "rejected"
  | "cancelled"
  | "expired";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization_name: string;
  location: string;
  latitude?: number | null;
  longitude?: number | null;
  is_active: boolean;
  isDemo?: true;
}

export interface Donation {
  id: string;
  restaurant_id: string;
  restaurant_name?: string;
  food_name: string;
  food_category: string;
  quantity: number;
  unit: string;
  description: string;
  prepared_at: string;
  storage_condition: string;
  location: string;
  pickup_deadline: string;
  status: DonationStatus;
  created_at: string;
  isDemo?: true;
}

export interface NGOProfile {
  id: string;
  user_id: string;
  organization_name: string;
  accepted_categories: string[];
  capacity: number;
  availability: boolean;
  location: string;
  latitude?: number | null;
  longitude?: number | null;
  /** Demo distance in km from default pickup area (clearly labelled). */
  demo_distance_km?: number;
  isDemo?: true;
}

export interface DonationMatch {
  ngo_id: string;
  organization_name: string;
  location: string;
  capacity: number;
  accepted_categories: string[];
  availability: boolean;
  eligible: boolean;
  disqualification_reason?: string;
  score: number;
  demo_distance_km: number;
  is_demo_distance: true;
  reasons: string[];
  breakdown: {
    distance: number;
    capacity_fit: number;
    category_preference: number;
    availability_deadline_fit: number;
  };
}

export interface DonationRequest {
  id: string;
  donation_id: string;
  ngo_id: string;
  ngo_name?: string;
  requested_quantity: number;
  status: DonationRequestStatus;
  note?: string;
  created_at: string;
  updated_at: string;
  isDemo?: true;
}

export interface DiscountedOffer {
  id: string;
  restaurant_id: string;
  restaurant_name?: string;
  food_name: string;
  quantity: number;
  unit: string;
  original_price: number;
  offer_price: number;
  currency: string;
  available_from: string;
  pickup_deadline: string;
  status: OfferStatus;
  description: string;
  isDemo?: true;
}

export interface OfferOrder {
  id: string;
  offer_id: string;
  buyer_id: string;
  buyer_name?: string;
  quantity: number;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
  isDemo?: true;
}

export interface AdminSummary {
  total_donations: number;
  available_donations: number;
  total_requests: number;
  pending_requests: number;
  completed_handovers: number;
  total_offers: number;
  total_orders: number;
  active_ngos: number;
}

export interface ActivityEvent {
  id: string;
  timestamp: string;
  actor_role: UserRole;
  actor_name: string;
  action: string;
  entity_type: "donation" | "request" | "offer" | "order" | "profile";
  entity_id: string;
  detail: string;
  isDemo?: true;
}

/** Structured extraction result per PRD Section 8. */
export interface ExtractionSuggestion {
  food_name: string | null;
  food_category: string | null;
  quantity: number | null;
  unit: string | null;
  description: string | null;
  prepared_at: string | null;
  storage_condition: string | null;
  location: string | null;
  pickup_deadline: string | null;
  missing_fields: string[];
  uncertain_fields: string[];
  source: "local_demo_parser" | "gemini_api";
}
