/**
 * DEMO DATA — every record in this file is fictional.
 *
 * These records exist so screens have something to show before the FastAPI
 * backend is connected. They are not real restaurants, NGOs or donations, and
 * nothing here is sent to or read from a backend. Any screen that renders
 * them must show the "Demo data" label (see components/common/DemoBadge).
 */
import type { RoleId } from "@/config/roles";

export type DonationStatus = "available" | "requested" | "accepted" | "completed";

export interface DemoRestaurant {
  id: string;
  name: string;
  area: string;
  isDemo: true;
}

export interface DemoNgo {
  id: string;
  name: string;
  area: string;
  dailyCapacityMeals: number;
  isDemo: true;
}

export interface DemoDonation {
  id: string;
  restaurantId: string;
  foodName: string;
  category: string;
  quantity: number;
  unit: string;
  pickupDeadline: string;
  status: DonationStatus;
  isDemo: true;
}

export interface DemoStat {
  label: string;
  value: string;
  hint: string;
  tone: "coral" | "green" | "saffron";
}

export const DEMO_RESTAURANTS: DemoRestaurant[] = [
  { id: "demo-rest-1", name: "Saffron Table (demo)", area: "Riverside", isDemo: true },
  { id: "demo-rest-2", name: "Green Ladle Kitchen (demo)", area: "Old Town", isDemo: true },
];

export const DEMO_NGOS: DemoNgo[] = [
  {
    id: "demo-ngo-1",
    name: "Open Plate Collective (demo)",
    area: "Riverside",
    dailyCapacityMeals: 120,
    isDemo: true,
  },
  {
    id: "demo-ngo-2",
    name: "Harbour Community Kitchen (demo)",
    area: "Old Town",
    dailyCapacityMeals: 80,
    isDemo: true,
  },
];

export const DEMO_DONATIONS: DemoDonation[] = [
  {
    id: "demo-don-1",
    restaurantId: "demo-rest-1",
    foodName: "Vegetable biryani",
    category: "Cooked meal",
    quantity: 40,
    unit: "portion",
    pickupDeadline: "2026-12-19T21:00:00Z",
    status: "available",
    isDemo: true,
  },
  {
    id: "demo-don-2",
    restaurantId: "demo-rest-1",
    foodName: "Flatbreads",
    category: "Bakery",
    quantity: 60,
    unit: "piece",
    pickupDeadline: "2026-12-19T20:30:00Z",
    status: "requested",
    isDemo: true,
  },
  {
    id: "demo-don-3",
    restaurantId: "demo-rest-2",
    foodName: "Lentil soup",
    category: "Cooked meal",
    quantity: 12,
    unit: "litre",
    pickupDeadline: "2026-12-19T19:45:00Z",
    status: "accepted",
    isDemo: true,
  },
  {
    id: "demo-don-4",
    restaurantId: "demo-rest-2",
    foodName: "Roasted vegetable trays",
    category: "Cooked meal",
    quantity: 6,
    unit: "tray",
    pickupDeadline: "2026-12-18T20:00:00Z",
    status: "completed",
    isDemo: true,
  },
];

const countByStatus = (status: DonationStatus) =>
  DEMO_DONATIONS.filter((donation) => donation.status === status).length;

/** Headline figures per role, computed from the fictional records above. */
export const DEMO_ROLE_STATS: Record<RoleId, DemoStat[]> = {
  restaurant: [
    {
      label: "Total donations",
      value: String(DEMO_DONATIONS.length),
      hint: "Across demo restaurants",
      tone: "coral",
    },
    {
      label: "Available now",
      value: String(countByStatus("available")),
      hint: "Waiting for an NGO",
      tone: "green",
    },
    {
      label: "Pending NGO requests",
      value: String(countByStatus("requested")),
      hint: "Need a response",
      tone: "saffron",
    },
    {
      label: "Completed handovers",
      value: String(countByStatus("completed")),
      hint: "Collected by an NGO",
      tone: "green",
    },
  ],
  ngo: [
    {
      label: "Available donations",
      value: String(countByStatus("available")),
      hint: "Open to request",
      tone: "green",
    },
    {
      label: "Pending requests",
      value: String(countByStatus("requested")),
      hint: "Awaiting the restaurant",
      tone: "saffron",
    },
    {
      label: "Accepted donations",
      value: String(countByStatus("accepted")),
      hint: "Ready to collect",
      tone: "coral",
    },
    {
      label: "Completed collections",
      value: String(countByStatus("completed")),
      hint: "Handed over",
      tone: "green",
    },
  ],
  buyer: [],
  admin: [
    {
      label: "Total donations",
      value: String(DEMO_DONATIONS.length),
      hint: "All demo records",
      tone: "coral",
    },
    {
      label: "Donation requests",
      value: String(countByStatus("requested") + countByStatus("accepted")),
      hint: "Requested or accepted",
      tone: "saffron",
    },
    {
      label: "Completed handovers",
      value: String(countByStatus("completed")),
      hint: "Collected by an NGO",
      tone: "green",
    },
    {
      label: "Organisations",
      value: String(DEMO_RESTAURANTS.length + DEMO_NGOS.length),
      hint: "Demo restaurants and NGOs",
      tone: "green",
    },
  ],
};
