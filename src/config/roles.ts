import {
  Activity,
  ClipboardList,
  HandHeart,
  Inbox,
  LayoutDashboard,
  PackageSearch,
  PlusCircle,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  UserRound,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

import type { FileRouteTypes } from "@/routeTree.gen";

export type RoleId = "restaurant" | "ngo" | "buyer" | "admin";
export type Priority = "P0" | "P1";
export type AppPath = FileRouteTypes["to"];

export interface NavItem {
  label: string;
  /** Short label for the mobile tab bar. */
  shortLabel: string;
  to: AppPath;
  icon: LucideIcon;
  description: string;
  priority: Priority;
}

export interface RoleConfig {
  id: RoleId;
  label: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  priority: Priority;
  basePath: AppPath;
  nav: NavItem[];
}

/**
 * Single source of truth for the four product roles and their navigation.
 * Route files under src/routes/<role>.* must exist for every `to` listed here.
 */
export const ROLES: Record<RoleId, RoleConfig> = {
  restaurant: {
    id: "restaurant",
    label: "Restaurant",
    tagline: "Donate surplus food",
    description: "List surplus food as free donations and hand it over to matched NGOs.",
    icon: UtensilsCrossed,
    priority: "P0",
    basePath: "/restaurant",
    nav: [
      {
        label: "Dashboard",
        shortLabel: "Home",
        to: "/restaurant",
        icon: LayoutDashboard,
        description: "Overview of donations and handovers.",
        priority: "P0",
      },
      {
        label: "Create Donation",
        shortLabel: "Create",
        to: "/restaurant/create-donation",
        icon: PlusCircle,
        description: "Describe surplus food and review the AI-assisted listing.",
        priority: "P0",
      },
      {
        label: "My Donations",
        shortLabel: "Donations",
        to: "/restaurant/donations",
        icon: ClipboardList,
        description: "Track every donation you have published.",
        priority: "P0",
      },
      {
        label: "NGO Requests",
        shortLabel: "Requests",
        to: "/restaurant/requests",
        icon: Inbox,
        description: "Review and respond to requests from NGOs.",
        priority: "P0",
      },
      {
        label: "Discounted Offers",
        shortLabel: "Offers",
        to: "/restaurant/offers",
        icon: Tag,
        description: "Discounted offers for buyers, after donations work end to end.",
        priority: "P1",
      },
    ],
  },
  ngo: {
    id: "ngo",
    label: "NGO",
    tagline: "Collect food donations",
    description: "Browse matched donations, request them and coordinate collection.",
    icon: HandHeart,
    priority: "P0",
    basePath: "/ngo",
    nav: [
      {
        label: "Dashboard",
        shortLabel: "Home",
        to: "/ngo",
        icon: LayoutDashboard,
        description: "Overview of available and requested donations.",
        priority: "P0",
      },
      {
        label: "Browse Donations",
        shortLabel: "Browse",
        to: "/ngo/donations",
        icon: PackageSearch,
        description: "See available donations and recommended matches.",
        priority: "P0",
      },
      {
        label: "My Requests",
        shortLabel: "Requests",
        to: "/ngo/requests",
        icon: Inbox,
        description: "Follow the status of your donation requests.",
        priority: "P0",
      },
      {
        label: "My Profile",
        shortLabel: "Profile",
        to: "/ngo/profile",
        icon: UserRound,
        description: "Organisation details and collection capacity.",
        priority: "P0",
      },
    ],
  },
  buyer: {
    id: "buyer",
    label: "Buyer",
    tagline: "Discounted offers",
    description: "Browse discounted surplus-food offers. Planned after donations are complete.",
    icon: ShoppingBag,
    priority: "P1",
    basePath: "/buyer",
    nav: [
      {
        label: "Dashboard",
        shortLabel: "Home",
        to: "/buyer",
        icon: LayoutDashboard,
        description: "Overview of the buyer area.",
        priority: "P1",
      },
      {
        label: "Browse Offers",
        shortLabel: "Offers",
        to: "/buyer/offers",
        icon: Store,
        description: "Discounted offers from restaurants.",
        priority: "P1",
      },
      {
        label: "My Orders",
        shortLabel: "Orders",
        to: "/buyer/orders",
        icon: ClipboardList,
        description: "Offers you have reserved.",
        priority: "P1",
      },
      {
        label: "Profile",
        shortLabel: "Profile",
        to: "/buyer/profile",
        icon: UserRound,
        description: "Your buyer details.",
        priority: "P1",
      },
    ],
  },
  admin: {
    id: "admin",
    label: "Admin / Demo Operator",
    tagline: "Platform oversight",
    description: "Monitor donations, requests and activity across the platform.",
    icon: ShieldCheck,
    priority: "P0",
    basePath: "/admin",
    nav: [
      {
        label: "Dashboard",
        shortLabel: "Home",
        to: "/admin",
        icon: LayoutDashboard,
        description: "Platform-wide overview.",
        priority: "P0",
      },
      {
        label: "Donations",
        shortLabel: "Donations",
        to: "/admin/donations",
        icon: ClipboardList,
        description: "All donation records.",
        priority: "P0",
      },
      {
        label: "Requests",
        shortLabel: "Requests",
        to: "/admin/requests",
        icon: Inbox,
        description: "All NGO donation requests.",
        priority: "P0",
      },
      {
        label: "Activity",
        shortLabel: "Activity",
        to: "/admin/activity",
        icon: Activity,
        description: "Recent platform activity.",
        priority: "P0",
      },
    ],
  },
};

export const ROLE_ORDER: RoleId[] = ["restaurant", "ngo", "buyer", "admin"];
export const ROLE_LIST: RoleConfig[] = ROLE_ORDER.map((id) => ROLES[id]);
