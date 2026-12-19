import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import {
  DEMO_ACTIVE_BUYER_ID,
  DEMO_ACTIVE_NGO_ID,
  DEMO_ACTIVE_RESTAURANT_ID,
  DEMO_ACTIVITY,
  DEMO_BUYER_PROFILE,
  DEMO_DONATIONS,
  DEMO_NGOS,
  DEMO_OFFERS,
  DEMO_ORDERS,
  DEMO_REQUESTS,
  DEMO_RESTAURANTS,
} from "@/data/demoData";
import type { RoleId } from "@/config/roles";
import type {
  ActivityEvent,
  AdminSummary,
  DiscountedOffer,
  Donation,
  DonationMatch,
  DonationRequest,
  DonationStatus,
  NGOProfile,
  OfferOrder,
  OrderStatus,
  User,
} from "@/types/prd";
import { matchNgosForDonation } from "@/utils/matching";

/** Allowed forward/terminal donation status transitions (PRD Section 12). */
const ALLOWED_DONATION_TRANSITIONS: Record<DonationStatus, DonationStatus[]> = {
  available: ["requested", "cancelled", "expired"],
  requested: ["accepted", "rejected", "cancelled", "expired", "available"],
  accepted: ["ready_for_pickup", "picked_up", "cancelled", "expired"],
  ready_for_pickup: ["picked_up", "cancelled", "expired"],
  picked_up: ["distributed"],
  distributed: [],
  rejected: [],
  cancelled: [],
  expired: [],
};

/** Allowed forward/terminal offer order transitions (PRD Section 12, P1). */
const ALLOWED_ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  reserved: ["confirmed", "rejected", "cancelled", "expired"],
  confirmed: ["ready_for_pickup", "cancelled", "expired"],
  ready_for_pickup: ["completed", "cancelled", "expired"],
  completed: [],
  rejected: [],
  cancelled: [],
  expired: [],
};

export interface ActionResult<T = void> {
  ok: boolean;
  error?: string;
  data?: T;
}

export interface NewDonationInput {
  food_name: string;
  food_category: string;
  quantity: number;
  unit: string;
  description: string;
  prepared_at: string;
  storage_condition: string;
  location: string;
  pickup_deadline: string;
}

export interface NewOfferInput {
  food_name: string;
  quantity: number;
  unit: string;
  original_price: number;
  offer_price: number;
  available_from: string;
  pickup_deadline: string;
  description: string;
}

export interface AuthSession {
  email: string;
  name: string;
  organization: string;
  role: RoleId;
}

interface FoodBridgeContextValue {
  session: AuthSession | null;
  sessionReady: boolean;
  loginSession: (session: AuthSession) => void;
  logoutSession: () => void;
  activeRestaurant: User;
  activeNgo: NGOProfile;
  buyerProfile: User;
  restaurants: User[];
  ngos: NGOProfile[];
  donations: Donation[];
  requests: DonationRequest[];
  offers: DiscountedOffer[];
  orders: OfferOrder[];
  activity: ActivityEvent[];
  adminSummary: AdminSummary;
  createDonation: (input: NewDonationInput) => ActionResult<Donation>;
  transitionDonationStatus: (donationId: string, nextStatus: DonationStatus) => ActionResult;
  getMatches: (donationId: string) => DonationMatch[];
  submitDonationRequest: (
    donationId: string,
    requestedQuantity: number,
    note?: string,
  ) => ActionResult<DonationRequest>;
  decideDonationRequest: (requestId: string, decision: "accepted" | "rejected") => ActionResult;
  updateNgoProfile: (updates: Partial<Pick<NGOProfile, "organization_name" | "location" | "capacity" | "availability" | "accepted_categories">>) => void;
  createOffer: (input: NewOfferInput) => ActionResult<DiscountedOffer>;
  placeDemoOrder: (offerId: string, quantity: number) => ActionResult<OfferOrder>;
  transitionOrderStatus: (orderId: string, nextStatus: OrderStatus) => ActionResult;
  updateBuyerProfile: (updates: Partial<Pick<User, "name" | "email" | "location">>) => void;
  getNextDonationStatuses: (current: DonationStatus) => DonationStatus[];
  getNextOrderStatuses: (current: OrderStatus) => OrderStatus[];
}

const FoodBridgeContext = createContext<FoodBridgeContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

const STORAGE_KEY = "foodbridge-ai-state-v1";
const SESSION_KEY = "foodbridge-ai-session-v1";

interface PersistedState {
  ngos: NGOProfile[];
  donations: Donation[];
  requests: DonationRequest[];
  offers: DiscountedOffer[];
  orders: OfferOrder[];
  activity: ActivityEvent[];
  buyerProfile: User;
}

function loadState<T>(fallback: T, pick: (s: Partial<PersistedState>) => T | undefined): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return pick(parsed) ?? fallback;
  } catch {
    return fallback;
  }
}

export function FoodBridgeProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (raw) {
        setSession(JSON.parse(raw) as AuthSession);
      }
    } catch {
      // Ignore invalid stored session.
    } finally {
      setSessionReady(true);
    }
  }, []);

  const loginSession = useCallback((next: AuthSession) => {
    setSession(next);
    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error.
    }
  }, []);

  const logoutSession = useCallback(() => {
    setSession(null);
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage error.
    }
  }, []);

  const [ngos, setNgos] = useState<NGOProfile[]>(() => loadState(DEMO_NGOS, (s) => s.ngos));
  const [donations, setDonations] = useState<Donation[]>(() =>
    loadState(DEMO_DONATIONS, (s) => s.donations),
  );
  const [requests, setRequests] = useState<DonationRequest[]>(() =>
    loadState(DEMO_REQUESTS, (s) => s.requests),
  );
  const [offers, setOffers] = useState<DiscountedOffer[]>(() =>
    loadState(DEMO_OFFERS, (s) => s.offers),
  );
  const [orders, setOrders] = useState<OfferOrder[]>(() =>
    loadState(DEMO_ORDERS, (s) => s.orders),
  );
  const [activity, setActivity] = useState<ActivityEvent[]>(() =>
    loadState(DEMO_ACTIVITY, (s) => s.activity),
  );
  const [buyerProfile, setBuyerProfile] = useState<User>(() =>
    loadState(DEMO_BUYER_PROFILE, (s) => s.buyerProfile),
  );

  useEffect(() => {
    try {
      const snapshot: PersistedState = {
        ngos,
        donations,
        requests,
        offers,
        orders,
        activity,
        buyerProfile,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota or private browsing errors.
    }
  }, [ngos, donations, requests, offers, orders, activity, buyerProfile]);

  const activeRestaurant =
    DEMO_RESTAURANTS.find((r) => r.id === DEMO_ACTIVE_RESTAURANT_ID) ?? DEMO_RESTAURANTS[0]!;
  const activeNgo = ngos.find((n) => n.id === DEMO_ACTIVE_NGO_ID) ?? ngos[0]!;

  const logActivity = useCallback((event: Omit<ActivityEvent, "id" | "timestamp" | "isDemo">) => {
    setActivity((prev) => [
      {
        ...event,
        id: makeId("act"),
        timestamp: new Date().toISOString(),
        isDemo: true,
      },
      ...prev,
    ]);
  }, []);

  const createDonation = useCallback(
    (input: NewDonationInput): ActionResult<Donation> => {
      if (
        !input.food_name.trim() ||
        !input.food_category.trim() ||
        !input.unit.trim() ||
        !input.location.trim() ||
        !input.storage_condition.trim() ||
        !input.prepared_at.trim() ||
        !input.pickup_deadline.trim() ||
        !(input.quantity > 0)
      ) {
        return { ok: false, error: "Please complete all required donation fields before publishing." };
      }

      const created: Donation = {
        id: makeId("demo-don"),
        restaurant_id: activeRestaurant.id,
        restaurant_name: activeRestaurant.organization_name,
        food_name: input.food_name.trim(),
        food_category: input.food_category,
        quantity: input.quantity,
        unit: input.unit.trim(),
        description: input.description.trim() || input.food_name.trim(),
        prepared_at: input.prepared_at,
        storage_condition: input.storage_condition.trim(),
        location: input.location.trim(),
        pickup_deadline: input.pickup_deadline,
        status: "available",
        created_at: new Date().toISOString(),
        isDemo: true,
      };

      setDonations((prev) => [created, ...prev]);
      logActivity({
        actor_role: "restaurant",
        actor_name: activeRestaurant.organization_name,
        action: "Created donation",
        entity_type: "donation",
        entity_id: created.id,
        detail: `Published ${created.quantity} ${created.unit} of ${created.food_name} as Available.`,
      });
      return { ok: true, data: created };
    },
    [activeRestaurant, logActivity],
  );

  const transitionDonationStatus = useCallback(
    (donationId: string, nextStatus: DonationStatus): ActionResult => {
      const target = donations.find((d) => d.id === donationId);
      if (!target) return { ok: false, error: "Donation not found." };
      const allowed = ALLOWED_DONATION_TRANSITIONS[target.status];
      if (!allowed.includes(nextStatus)) {
        return {
          ok: false,
          error: `Cannot move donation from "${target.status}" to "${nextStatus}".`,
        };
      }
      setDonations((prev) =>
        prev.map((d) => (d.id === donationId ? { ...d, status: nextStatus } : d)),
      );
      logActivity({
        actor_role: nextStatus === "picked_up" || nextStatus === "distributed" ? "ngo" : "restaurant",
        actor_name:
          nextStatus === "picked_up" || nextStatus === "distributed"
            ? activeNgo.organization_name
            : activeRestaurant.organization_name,
        action: "Updated donation status",
        entity_type: "donation",
        entity_id: donationId,
        detail: `${target.food_name}: ${target.status} → ${nextStatus}.`,
      });
      return { ok: true };
    },
    [donations, activeNgo, activeRestaurant, logActivity],
  );

  const getMatches = useCallback(
    (donationId: string): DonationMatch[] => {
      const target = donations.find((d) => d.id === donationId);
      if (!target) return [];
      return matchNgosForDonation(target, ngos);
    },
    [donations, ngos],
  );

  const submitDonationRequest = useCallback(
    (donationId: string, requestedQuantity: number, note?: string): ActionResult<DonationRequest> => {
      const target = donations.find((d) => d.id === donationId);
      if (!target) return { ok: false, error: "Donation not found." };
      if (target.status !== "available" && target.status !== "requested") {
        return { ok: false, error: "This donation is no longer open for requests." };
      }
      if (!(requestedQuantity > 0) || requestedQuantity > target.quantity) {
        return {
          ok: false,
          error: `Requested quantity must be between 1 and ${target.quantity} ${target.unit}.`,
        };
      }
      const alreadyPending = requests.some(
        (r) =>
          r.donation_id === donationId && r.ngo_id === activeNgo.id && r.status === "pending",
      );
      if (alreadyPending) {
        return { ok: false, error: "You already have a pending request for this donation." };
      }

      const now = new Date().toISOString();
      const trimmedNote = note?.trim();
      const newReq: DonationRequest = {
        id: makeId("demo-req"),
        donation_id: donationId,
        ngo_id: activeNgo.id,
        ngo_name: activeNgo.organization_name,
        requested_quantity: requestedQuantity,
        status: "pending",
        ...(trimmedNote ? { note: trimmedNote } : {}),
        created_at: now,
        updated_at: now,
        isDemo: true,
      };
      setRequests((prev) => [newReq, ...prev]);
      if (target.status === "available") {
        setDonations((prev) =>
          prev.map((d) => (d.id === donationId ? { ...d, status: "requested" } : d)),
        );
      }
      logActivity({
        actor_role: "ngo",
        actor_name: activeNgo.organization_name,
        action: "Submitted request",
        entity_type: "request",
        entity_id: newReq.id,
        detail: `Requested ${requestedQuantity} ${target.unit} of ${target.food_name}.`,
      });
      return { ok: true, data: newReq };
    },
    [donations, requests, activeNgo, logActivity],
  );

  const decideDonationRequest = useCallback(
    (requestId: string, decision: "accepted" | "rejected"): ActionResult => {
      const targetReq = requests.find((r) => r.id === requestId);
      if (!targetReq) return { ok: false, error: "Request not found." };
      if (targetReq.status !== "pending") {
        return { ok: false, error: "Only pending requests can be updated." };
      }

      const targetDonation = donations.find((d) => d.id === targetReq.donation_id);
      if (!targetDonation) return { ok: false, error: "Linked donation not found." };

      if (decision === "accepted") {
        const alreadyAccepted = requests.some(
          (r) =>
            r.donation_id === targetReq.donation_id &&
            r.id !== requestId &&
            r.status === "accepted",
        );
        if (alreadyAccepted) {
          return {
            ok: false,
            error: "Another NGO has already been confirmed for this donation.",
          };
        }
      }

      const now = new Date().toISOString();
      setRequests((prev) =>
        prev.map((r) => {
          if (r.id === requestId) return { ...r, status: decision, updated_at: now };
          // Auto-reject all competing pending requests when confirming one recipient (FR-07)
          if (
            decision === "accepted" &&
            r.donation_id === targetReq.donation_id &&
            r.status === "pending"
          ) {
            return { ...r, status: "rejected", updated_at: now };
          }
          return r;
        }),
      );

      if (decision === "accepted") {
        setDonations((prev) =>
          prev.map((d) => (d.id === targetReq.donation_id ? { ...d, status: "accepted" } : d)),
        );
      } else {
        const hasOtherPending = requests.some(
          (r) =>
            r.donation_id === targetReq.donation_id &&
            r.id !== requestId &&
            r.status === "pending",
        );
        if (!hasOtherPending && targetDonation.status === "requested") {
          setDonations((prev) =>
            prev.map((d) => (d.id === targetReq.donation_id ? { ...d, status: "available" } : d)),
          );
        }
      }

      logActivity({
        actor_role: "restaurant",
        actor_name: activeRestaurant.organization_name,
        action: decision === "accepted" ? "Confirmed NGO recipient" : "Rejected NGO request",
        entity_type: "request",
        entity_id: requestId,
        detail: `${targetReq.ngo_name ?? targetReq.ngo_id} was ${decision} for ${targetDonation.food_name}.`,
      });
      return { ok: true };
    },
    [requests, donations, activeRestaurant, logActivity],
  );

  const updateNgoProfile = useCallback(
    (
      updates: Partial<
        Pick<
          NGOProfile,
          "organization_name" | "location" | "capacity" | "availability" | "accepted_categories"
        >
      >,
    ) => {
      setNgos((prev) =>
        prev.map((ngo) => (ngo.id === activeNgo.id ? { ...ngo, ...updates } : ngo)),
      );
      logActivity({
        actor_role: "ngo",
        actor_name: updates.organization_name ?? activeNgo.organization_name,
        action: "Updated NGO profile",
        entity_type: "profile",
        entity_id: activeNgo.id,
        detail: "Updated categories, capacity, or pickup availability.",
      });
    },
    [activeNgo, logActivity],
  );

  const createOffer = useCallback(
    (input: NewOfferInput): ActionResult<DiscountedOffer> => {
      if (
        !input.food_name.trim() ||
        !(input.quantity > 0) ||
        !(input.original_price > 0) ||
        !(input.offer_price > 0) ||
        input.offer_price >= input.original_price
      ) {
        return {
          ok: false,
          error: "Enter valid food details, quantity, and an offer price lower than the original price.",
        };
      }
      const offer: DiscountedOffer = {
        id: makeId("demo-offer"),
        restaurant_id: activeRestaurant.id,
        restaurant_name: activeRestaurant.organization_name,
        food_name: input.food_name.trim(),
        quantity: input.quantity,
        unit: input.unit.trim() || "portion",
        original_price: input.original_price,
        offer_price: input.offer_price,
        currency: "USD",
        available_from: input.available_from,
        pickup_deadline: input.pickup_deadline,
        status: "active",
        description: input.description.trim() || "Separate paid/demo discounted offer.",
        isDemo: true,
      };
      setOffers((prev) => [offer, ...prev]);
      logActivity({
        actor_role: "restaurant",
        actor_name: activeRestaurant.organization_name,
        action: "Created discounted offer (P1)",
        entity_type: "offer",
        entity_id: offer.id,
        detail: `Listed ${offer.quantity} ${offer.unit} of ${offer.food_name} at $${offer.offer_price.toFixed(2)}.`,
      });
      return { ok: true, data: offer };
    },
    [activeRestaurant, logActivity],
  );

  const placeDemoOrder = useCallback(
    (offerId: string, quantity: number): ActionResult<OfferOrder> => {
      const offer = offers.find((o) => o.id === offerId);
      if (!offer) return { ok: false, error: "Offer not found." };
      if (offer.status !== "active") {
        return { ok: false, error: "This offer is no longer active." };
      }
      if (!(quantity > 0) || quantity > offer.quantity) {
        return { ok: false, error: `Quantity must be between 1 and ${offer.quantity}.` };
      }
      const now = new Date().toISOString();
      const order: OfferOrder = {
        id: makeId("demo-order"),
        offer_id: offerId,
        buyer_id: DEMO_ACTIVE_BUYER_ID,
        buyer_name: buyerProfile.name,
        quantity,
        status: "reserved",
        created_at: now,
        updated_at: now,
        isDemo: true,
      };
      setOrders((prev) => [order, ...prev]);
      logActivity({
        actor_role: "buyer",
        actor_name: buyerProfile.name,
        action: "Placed demo order (P1)",
        entity_type: "order",
        entity_id: order.id,
        detail: `Reserved ${quantity} ${offer.unit} of ${offer.food_name} (no real payment).`,
      });
      return { ok: true, data: order };
    },
    [offers, buyerProfile, logActivity],
  );

  const transitionOrderStatus = useCallback(
    (orderId: string, nextStatus: OrderStatus): ActionResult => {
      const order = orders.find((o) => o.id === orderId);
      if (!order) return { ok: false, error: "Order not found." };
      if (!ALLOWED_ORDER_TRANSITIONS[order.status].includes(nextStatus)) {
        return {
          ok: false,
          error: `Cannot move order from "${order.status}" to "${nextStatus}".`,
        };
      }
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status: nextStatus, updated_at: new Date().toISOString() } : o,
        ),
      );
      logActivity({
        actor_role: "restaurant",
        actor_name: activeRestaurant.organization_name,
        action: "Updated order status (P1)",
        entity_type: "order",
        entity_id: orderId,
        detail: `Order ${orderId}: ${order.status} → ${nextStatus}.`,
      });
      return { ok: true };
    },
    [orders, activeRestaurant, logActivity],
  );

  const updateBuyerProfile = useCallback(
    (updates: Partial<Pick<User, "name" | "email" | "location">>) => {
      setBuyerProfile((prev) => ({ ...prev, ...updates }));
    },
    [],
  );

  const adminSummary = useMemo<AdminSummary>(
    () => ({
      total_donations: donations.length,
      available_donations: donations.filter((d) => d.status === "available").length,
      total_requests: requests.length,
      pending_requests: requests.filter((r) => r.status === "pending").length,
      completed_handovers: donations.filter(
        (d) => d.status === "picked_up" || d.status === "distributed",
      ).length,
      total_offers: offers.length,
      total_orders: orders.length,
      active_ngos: ngos.filter((n) => n.availability).length,
    }),
    [donations, requests, offers, orders, ngos],
  );

  const value: FoodBridgeContextValue = {
    session,
    sessionReady,
    loginSession,
    logoutSession,
    activeRestaurant,
    activeNgo,
    buyerProfile,
    restaurants: DEMO_RESTAURANTS,
    ngos,
    donations,
    requests,
    offers,
    orders,
    activity,
    adminSummary,
    createDonation,
    transitionDonationStatus,
    getMatches,
    submitDonationRequest,
    decideDonationRequest,
    updateNgoProfile,
    createOffer,
    placeDemoOrder,
    transitionOrderStatus,
    updateBuyerProfile,
    getNextDonationStatuses: (current) => ALLOWED_DONATION_TRANSITIONS[current] ?? [],
    getNextOrderStatuses: (current) => ALLOWED_ORDER_TRANSITIONS[current] ?? [],
  };

  return <FoodBridgeContext.Provider value={value}>{children}</FoodBridgeContext.Provider>;
}

export function useFoodBridge() {
  const ctx = useContext(FoodBridgeContext);
  if (!ctx) throw new Error("useFoodBridge must be used inside FoodBridgeProvider");
  return ctx;
}
