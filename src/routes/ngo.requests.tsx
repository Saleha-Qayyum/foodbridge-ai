import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Inbox, PackageSearch } from "lucide-react";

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

export const Route = createFileRoute("/ngo/requests")({
  head: () => ({
    meta: pageMeta(
      "My Requests — FoodBridge AI",
      "Track the status of your NGO donation requests and confirm pickup handover.",
    ),
  }),
  component: NgoRequestsPage,
});

function NgoRequestsPage() {
  const { requests, donations, activeNgo, transitionDonationStatus } = useFoodBridge();
  const [feedback, setFeedback] = useState<{ tone: "ok" | "err"; message: string } | null>(null);

  const myRequests = requests.filter((r) => r.ngo_id === activeNgo.id);

  function updateHandover(donationId: string, nextStatus: DonationStatus) {
    const res = transitionDonationStatus(donationId, nextStatus);
    if (res.ok) {
      setFeedback({ tone: "ok", message: `Donation marked as "${formatStatus(nextStatus)}".` });
    } else {
      setFeedback({ tone: "err", message: res.error ?? "Status update failed." });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="NGO"
        title="My Requests"
        description="Follow your submitted donation requests and record pickup/distribution once confirmed."
        actions={
          <Button asChild variant="outline">
            <Link to="/ngo/donations">
              <PackageSearch aria-hidden="true" />
              Browse Donations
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

      {myRequests.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No requests submitted yet"
          description="Open Browse Donations to request an available surplus listing."
        />
      ) : (
        <div className="space-y-4">
          {myRequests.map((req) => {
            const donation = donations.find((d) => d.id === req.donation_id);
            const canPickUp =
              req.status === "accepted" &&
              (donation?.status === "accepted" || donation?.status === "ready_for_pickup");
            const canDistribute = req.status === "accepted" && donation?.status === "picked_up";

            return (
              <Card key={req.id} className="p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={getMealImage(donation?.food_name ?? "", donation?.food_category)}
                      alt={donation?.food_name ?? "Donation meal"}
                      className="size-16 shrink-0 rounded-xl border object-cover"
                    />
                    <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold">
                        {donation?.food_name ?? req.donation_id}
                      </h2>
                      <StatusBadge
                        tone={
                          req.status === "accepted"
                            ? "green"
                            : req.status === "pending"
                              ? "saffron"
                              : "neutral"
                        }
                      >
                        Request: {formatStatus(req.status)}
                      </StatusBadge>
                      {donation ? (
                        <StatusBadge tone="coral">
                          Donation: {formatStatus(donation.status)}
                        </StatusBadge>
                      ) : null}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Requested {formatQuantity(req.requested_quantity, donation?.unit ?? "unit")} •{" "}
                      {donation?.restaurant_name ?? "Restaurant"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Submitted {formatDateTime(req.created_at)}
                      {donation ? ` • Pickup by ${formatDateTime(donation.pickup_deadline)}` : ""}
                    </p>
                    </div>
                  </div>

                  {donation && (canPickUp || canDistribute) ? (
                    <div className="flex flex-wrap gap-2">
                      {canPickUp ? (
                        <Button
                          size="sm"
                          onClick={() => updateHandover(donation.id, "picked_up")}
                        >
                          Mark Picked Up
                        </Button>
                      ) : null}
                      {canDistribute ? (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => updateHandover(donation.id, "distributed")}
                        >
                          Mark Distributed
                        </Button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
