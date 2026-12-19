import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, Clock, MapPin, Package, PlusCircle, Sparkles } from "lucide-react";

import { PageHeader } from "@/components/common/PageHeader";
import { StatCard } from "@/components/common/StatCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ROLES, type RoleId } from "@/config/roles";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { formatDateTime, formatQuantity, formatStatus } from "@/utils/formatters";
import { getMealImage } from "@/utils/mealImages";

const toneIcons = { coral: Package, green: CircleCheck, saffron: Clock } as const;

export function RoleOverview({ role: roleId }: { role: RoleId }) {
  const role = ROLES[roleId];
  const { donations, requests, offers, orders, adminSummary, activeNgo, activeRestaurant } =
    useFoodBridge();
  const sections = role.nav.filter((item) => item.to !== role.basePath);

  const stats = (() => {
    if (roleId === "restaurant") {
      const mine = donations.filter((d) => d.restaurant_id === activeRestaurant.id);
      const pendingReqs = requests.filter(
        (r) => r.status === "pending" && mine.some((d) => d.id === r.donation_id),
      ).length;
      return [
        {
          label: "Total donations",
          value: String(mine.length),
          hint: activeRestaurant.organization_name,
          tone: "coral" as const,
        },
        {
          label: "Available now",
          value: String(mine.filter((d) => d.status === "available").length),
          hint: "Open for NGO pickup",
          tone: "green" as const,
        },
        {
          label: "Pending requests",
          value: String(pendingReqs),
          hint: "Awaiting confirmation",
          tone: "saffron" as const,
        },
        {
          label: "Completed handovers",
          value: String(
            mine.filter((d) => d.status === "picked_up" || d.status === "distributed").length,
          ),
          hint: "Collected or distributed",
          tone: "green" as const,
        },
      ];
    }
    if (roleId === "ngo") {
      const myReqs = requests.filter((r) => r.ngo_id === activeNgo.id);
      return [
        {
          label: "Available donations",
          value: String(
            donations.filter((d) => d.status === "available" || d.status === "requested").length,
          ),
          hint: "Open to request",
          tone: "green" as const,
        },
        {
          label: "Pending requests",
          value: String(myReqs.filter((r) => r.status === "pending").length),
          hint: "Awaiting restaurant",
          tone: "saffron" as const,
        },
        {
          label: "Accepted pickups",
          value: String(myReqs.filter((r) => r.status === "accepted").length),
          hint: "Ready to collect",
          tone: "coral" as const,
        },
        {
          label: "Capacity",
          value: `${activeNgo.capacity}`,
          hint: activeNgo.availability ? "Available for pickup" : "Paused",
          tone: "green" as const,
        },
      ];
    }
    if (roleId === "buyer") {
      return [
        {
          label: "Active offers",
          value: String(offers.filter((o) => o.status === "active").length),
          hint: "Discounted surplus meals",
          tone: "coral" as const,
        },
        {
          label: "My orders",
          value: String(orders.length),
          hint: "Reserved & confirmed",
          tone: "saffron" as const,
        },
      ];
    }
    return [
      {
        label: "Total donations",
        value: String(adminSummary.total_donations),
        hint: `${adminSummary.available_donations} available`,
        tone: "coral" as const,
      },
      {
        label: "Donation requests",
        value: String(adminSummary.total_requests),
        hint: `${adminSummary.pending_requests} pending`,
        tone: "saffron" as const,
      },
      {
        label: "Completed handovers",
        value: String(adminSummary.completed_handovers),
        hint: "Picked up or distributed",
        tone: "green" as const,
      },
      {
        label: "Active NGOs",
        value: String(adminSummary.active_ngos),
        hint: "Eligible for matching",
        tone: "green" as const,
      },
    ];
  })();

  const recentDonations =
    roleId === "restaurant"
      ? donations.filter((d) => d.restaurant_id === activeRestaurant.id).slice(0, 3)
      : roleId === "ngo"
        ? donations.filter((d) => d.status === "available" || d.status === "requested").slice(0, 3)
        : roleId === "admin"
          ? donations.slice(0, 4)
          : [];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={role.tagline}
        title={`${role.label} dashboard`}
        description={role.description}
        actions={
          roleId === "restaurant" ? (
            <Button asChild>
              <Link to="/restaurant/create-donation">
                <PlusCircle aria-hidden="true" />
                Create Donation
              </Link>
            </Button>
          ) : roleId === "ngo" ? (
            <Button asChild>
              <Link to="/ngo/donations">
                <Sparkles aria-hidden="true" />
                Browse Donations
              </Link>
            </Button>
          ) : undefined
        }
      />

      <section aria-labelledby="overview-heading" className="space-y-4">
        <h2 id="overview-heading" className="text-xl font-semibold">
          Overview
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} icon={toneIcons[stat.tone]} />
          ))}
        </div>
      </section>

      {recentDonations.length > 0 ? (
        <section aria-labelledby="recent-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="recent-heading" className="text-xl font-semibold">
              {roleId === "restaurant"
                ? "Recent donations"
                : roleId === "ngo"
                  ? "Open for collection"
                  : "Latest donations"}
            </h2>
            <Link
              to={
                roleId === "restaurant"
                  ? "/restaurant/donations"
                  : roleId === "ngo"
                    ? "/ngo/donations"
                    : "/admin/donations"
              }
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              View all
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {recentDonations.map((donation, index) => (
              <Card
                key={donation.id}
                className="flex flex-col overflow-hidden transition-shadow hover:shadow-ambient"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <img
                    src={getMealImage(donation.food_name, donation.food_category, index)}
                    alt={donation.food_name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-3 top-3">
                    <StatusBadge
                      tone={
                        donation.status === "available" || donation.status === "distributed"
                          ? "green"
                          : donation.status === "requested" || donation.status === "ready_for_pickup"
                            ? "saffron"
                            : "coral"
                      }
                    >
                      {formatStatus(donation.status)}
                    </StatusBadge>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4 space-y-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {donation.food_category}
                  </span>
                  <div className="space-y-1 flex-1">
                    <h3 className="font-display text-base font-semibold">{donation.food_name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {formatQuantity(donation.quantity, donation.unit)}
                    </p>
                  </div>
                  <div className="space-y-1 border-t pt-3 text-xs text-muted-foreground">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{donation.location}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                      Pickup by {formatDateTime(donation.pickup_deadline)}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="sections-heading" className="space-y-4">
        <h2 id="sections-heading" className="text-xl font-semibold">
          Quick access
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border bg-card p-5 transition-shadow hover:shadow-ambient focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="font-display font-semibold text-foreground">{item.label}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {item.description}
                </span>
              </span>
              <ArrowRight
                className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
