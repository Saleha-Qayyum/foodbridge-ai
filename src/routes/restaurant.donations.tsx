import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, MapPin, PlusCircle, Sparkles, XCircle } from "lucide-react";

import { EmptyState } from "@/components/common/FeedbackStates";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import type { DonationStatus } from "@/types/prd";
import { formatDateTime, formatQuantity, formatStatus } from "@/utils/formatters";
import { getMealImage } from "@/utils/mealImages";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/donations")({
  head: () => ({
    meta: pageMeta(
      "My Donations — FoodBridge AI",
      "Track published surplus donations, view ranked NGO matches, and update handover statuses.",
    ),
  }),
  component: RestaurantDonationsPage,
});

function toneForStatus(status: DonationStatus) {
  if (status === "available" || status === "distributed") return "green" as const;
  if (status === "requested" || status === "ready_for_pickup") return "saffron" as const;
  if (status === "accepted" || status === "picked_up") return "coral" as const;
  return "neutral" as const;
}

function RestaurantDonationsPage() {
  const {
    donations,
    activeRestaurant,
    getMatches,
    transitionDonationStatus,
    getNextDonationStatuses,
  } = useFoodBridge();

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: "ok" | "err"; message: string } | null>(null);

  const myDonations = donations.filter((d) => d.restaurant_id === activeRestaurant.id);
  const filtered =
    statusFilter === "all" ? myDonations : myDonations.filter((d) => d.status === statusFilter);
  const selectedMatches = selectedId ? getMatches(selectedId) : [];
  const selectedDonation = myDonations.find((d) => d.id === selectedId) ?? null;

  function handleTransition(donationId: string, nextStatus: DonationStatus) {
    const res = transitionDonationStatus(donationId, nextStatus);
    if (res.ok) {
      setFeedback({ tone: "ok", message: `Status updated to "${formatStatus(nextStatus)}".` });
    } else {
      setFeedback({ tone: "err", message: res.error ?? "Status transition failed." });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Restaurant"
        title="My Donations"
        description="View your published donations, inspect eligible NGO matches, and progress handover statuses."
        actions={
          <Button asChild>
            <Link to="/restaurant/create-donation">
              <PlusCircle aria-hidden="true" />
              Create Donation
            </Link>
          </Button>
        }
      />

      {feedback ? (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.tone === "ok"
              ? "border-secondary/30 bg-secondary-soft/40 text-foreground"
              : "border-destructive/30 bg-destructive/10 text-destructive"
          }`}
        >
          {feedback.message}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {["all", "available", "requested", "accepted", "ready_for_pickup", "picked_up", "distributed", "cancelled"].map(
          (status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === status
                  ? "bg-primary text-primary-foreground"
                  : "border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {status === "all" ? `All (${myDonations.length})` : formatStatus(status)}
            </button>
          ),
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={PlusCircle}
          title="No donations in this view"
          description="Create a new surplus-food donation or switch the status filter."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((donation, index) => {
            const nextStatuses = getNextDonationStatuses(donation.status);
            const isSelected = selectedId === donation.id;
            return (
              <Card key={donation.id} className="p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <img
                      src={getMealImage(donation.food_name, donation.food_category, index)}
                      alt={donation.food_name}
                      className="h-28 w-full shrink-0 rounded-xl border object-cover sm:size-24"
                    />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-semibold">{donation.food_name}</h2>
                        <StatusBadge tone={toneForStatus(donation.status)}>
                          {formatStatus(donation.status)}
                        </StatusBadge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {donation.food_category} • {formatQuantity(donation.quantity, donation.unit)} •{" "}
                        {donation.storage_condition}
                      </p>
                      <p className="text-sm text-muted-foreground">{donation.description}</p>
                      <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {donation.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3.5" aria-hidden="true" />
                          Pickup by {formatDateTime(donation.pickup_deadline)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={isSelected ? "secondary" : "outline"}
                      size="sm"
                      onClick={() => setSelectedId(isSelected ? null : donation.id)}
                    >
                      <Sparkles className="size-4" aria-hidden="true" />
                      {isSelected ? "Hide NGO Matches" : "View NGO Matches"}
                    </Button>
                  </div>
                </div>

                {nextStatuses.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2 border-t pt-3">
                    <span className="text-xs font-medium text-muted-foreground">Update status:</span>
                    {nextStatuses
                      .filter((s) => s !== "requested" && s !== "accepted" && s !== "rejected")
                      .map((next) => (
                        <Button
                          key={next}
                          size="sm"
                          variant={next === "cancelled" || next === "expired" ? "ghost" : "outline"}
                          onClick={() => handleTransition(donation.id, next)}
                        >
                          {formatStatus(next)}
                        </Button>
                      ))}
                  </div>
                ) : null}

                {isSelected && selectedDonation ? (
                  <div className="rounded-xl border bg-surface p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold">
                          Deterministic NGO Match Results (PRD §9)
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Weights: Distance 40% • Capacity fit 25% • Category 20% • Availability 15%.
                        </p>
                      </div>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {selectedMatches.map((match) => (
                        <div
                          key={match.ngo_id}
                          className={`rounded-xl border bg-card p-3.5 text-sm ${
                            match.eligible ? "border-secondary/30" : "opacity-75"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-semibold text-foreground">
                              {match.organization_name}
                            </span>
                            {match.eligible ? (
                              <StatusBadge tone="green" icon={<CheckCircle2 />}>
                                Score {match.score}
                              </StatusBadge>
                            ) : (
                              <StatusBadge tone="neutral" icon={<XCircle />}>
                                Ineligible
                              </StatusBadge>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {match.location} • Demo distance: {match.demo_distance_km.toFixed(1)} km
                          </p>
                          <ul className="mt-2 list-disc pl-4 text-xs text-muted-foreground space-y-0.5">
                            {match.reasons.map((reason) => (
                              <li key={reason}>{reason}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
