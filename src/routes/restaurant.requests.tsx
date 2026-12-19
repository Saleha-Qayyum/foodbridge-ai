import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Inbox, X } from "lucide-react";

import { EmptyState } from "@/components/common/FeedbackStates";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { formatDateTime, formatQuantity, formatStatus } from "@/utils/formatters";
import { getMealImage } from "@/utils/mealImages";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/requests")({
  head: () => ({
    meta: pageMeta(
      "NGO Requests — FoodBridge AI",
      "Review NGO requests for your donations and confirm at most one recipient.",
    ),
  }),
  component: RestaurantRequestsPage,
});

function RestaurantRequestsPage() {
  const { requests, donations, activeRestaurant, decideDonationRequest } = useFoodBridge();
  const [feedback, setFeedback] = useState<{ tone: "ok" | "err"; message: string } | null>(null);

  const myDonationIds = new Set(
    donations.filter((d) => d.restaurant_id === activeRestaurant.id).map((d) => d.id),
  );
  const incoming = requests.filter((r) => myDonationIds.has(r.donation_id));

  function handleDecision(requestId: string, decision: "accepted" | "rejected") {
    const res = decideDonationRequest(requestId, decision);
    if (res.ok) {
      setFeedback({
        tone: "ok",
        message:
          decision === "accepted"
            ? "NGO recipient confirmed! Any competing pending requests for this donation were automatically rejected."
            : "Request rejected.",
      });
    } else {
      setFeedback({ tone: "err", message: res.error ?? "Action failed." });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Restaurant"
        title="NGO Requests"
        description="Confirm at most one NGO per donation. Confirming one automatically rejects competing pending requests."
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

      {incoming.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No NGO requests yet"
          description="When an NGO requests one of your available donations, it will appear here for confirmation."
        />
      ) : (
        <div className="space-y-4">
          {incoming.map((req) => {
            const donation = donations.find((d) => d.id === req.donation_id);
            return (
              <Card key={req.id} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <img
                      src={getMealImage(donation?.food_name ?? "", donation?.food_category)}
                      alt={donation?.food_name ?? "Donation meal"}
                      className="size-16 shrink-0 rounded-xl border object-cover"
                    />
                    <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold">
                        {req.ngo_name ?? req.ngo_id}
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
                        {formatStatus(req.status)}
                      </StatusBadge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Donation: <strong>{donation?.food_name ?? req.donation_id}</strong> • Requested{" "}
                      {formatQuantity(req.requested_quantity, donation?.unit ?? "unit")}
                    </p>
                    {req.note ? (
                      <p className="text-sm text-muted-foreground">Note: “{req.note}”</p>
                    ) : null}
                    <p className="text-xs text-muted-foreground">
                      Submitted {formatDateTime(req.created_at)}
                    </p>
                    </div>
                  </div>

                  {req.status === "pending" ? (
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" onClick={() => handleDecision(req.id, "accepted")}>
                        <Check aria-hidden="true" />
                        Confirm NGO
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDecision(req.id, "rejected")}
                      >
                        <X aria-hidden="true" />
                        Reject
                      </Button>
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
