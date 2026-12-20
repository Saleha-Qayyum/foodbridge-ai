import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Info, MapPin, PackageSearch, Send, XCircle } from "lucide-react";

import { EmptyState } from "@/components/common/FeedbackStates";
import { FormField } from "@/components/common/FormField";
import { Modal } from "@/components/common/Modal";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { FOOD_CATEGORIES, type Donation } from "@/types/prd";
import { formatDateTime, formatQuantity, formatStatus } from "@/utils/formatters";
import { getMealImage } from "@/utils/mealImages";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/ngo/donations")({
  head: () => ({
    meta: pageMeta(
      "Browse Donations — FoodBridge AI",
      "Browse available surplus-food donations, check match eligibility, and submit a request.",
    ),
  }),
  component: NgoDonationsPage,
});

function NgoDonationsPage() {
  const { donations, activeNgo, getMatches, submitDonationRequest } = useFoodBridge();

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Donation | null>(null);
  const [requestedQty, setRequestedQty] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [feedback, setFeedback] = useState<{ tone: "ok" | "err"; message: string } | null>(null);

  const openDonations = donations.filter(
    (d) =>
      (d.status === "available" || d.status === "requested") &&
      (categoryFilter === "all" || d.food_category === categoryFilter),
  );

  function openDetail(donation: Donation) {
    setSelected(donation);
    setRequestedQty(String(donation.quantity));
    setNote("");
    setFeedback(null);
  }

  function handleRequest() {
    if (!selected) return;
    const res = submitDonationRequest(selected.id, Number(requestedQty), note);
    if (res.ok) {
      setFeedback({
        tone: "ok",
        message: `Request submitted for ${selected.food_name}. Track it under My Requests.`,
      });
      setSelected(null);
    } else {
      setFeedback({ tone: "err", message: res.error ?? "Could not submit request." });
    }
  }

  const selectedMatch = selected
    ? getMatches(selected.id).find((m) => m.ngo_id === activeNgo.id)
    : null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="NGO"
        title="Browse Donations"
        description="View open surplus donations, inspect eligibility match reasons, and submit a pickup request."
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
        <button
          type="button"
          onClick={() => setCategoryFilter("all")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            categoryFilter === "all"
              ? "bg-primary text-primary-foreground"
              : "border bg-card text-muted-foreground hover:text-foreground"
          }`}
        >
          All categories
        </button>
        {FOOD_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              categoryFilter === cat
                ? "bg-primary text-primary-foreground"
                : "border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {openDonations.length === 0 ? (
        <EmptyState
          icon={PackageSearch}
          title="No open donations in this category"
          description="Try another category or ask a restaurant to publish a new surplus donation."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {openDonations.map((donation, index) => {
            const match = getMatches(donation.id).find((m) => m.ngo_id === activeNgo.id);
            return (
              <Card key={donation.id} className="flex flex-col overflow-hidden transition-shadow hover:shadow-ambient">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <img
                    src={getMealImage(donation.food_name, donation.food_category, index)}
                    alt={donation.food_name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-3 top-3">
                    <StatusBadge tone={donation.status === "available" ? "green" : "saffron"}>
                      {formatStatus(donation.status)}
                    </StatusBadge>
                  </div>
                  <div className="absolute right-3 top-3">
                    {match?.eligible ? (
                      <StatusBadge tone="green" icon={<CheckCircle2 />}>
                        Match {match.score}
                      </StatusBadge>
                    ) : (
                      <StatusBadge tone="neutral" icon={<XCircle />}>
                        Not eligible
                      </StatusBadge>
                    )}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5 space-y-3">
                  <div className="space-y-1">
                    <h2 className="text-lg font-semibold">{donation.food_name}</h2>
                    <p className="text-xs text-muted-foreground">
                      {donation.restaurant_name} • {donation.food_category}
                    </p>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
                    {donation.description}
                  </p>

                  <div className="space-y-1 text-xs text-muted-foreground">
                    <p>
                      <strong>Quantity:</strong> {formatQuantity(donation.quantity, donation.unit)} •{" "}
                      <strong>Storage:</strong> {donation.storage_condition}
                    </p>
                    <p className="flex items-center gap-1">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {donation.location}
                      {match ? ` (~${match.demo_distance_km.toFixed(1)} km)` : ""}
                    </p>
                    <p className="flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" />
                      Pickup deadline: {formatDateTime(donation.pickup_deadline)}
                    </p>
                  </div>

                  <div className="border-t pt-3">
                    <Button className="w-full" onClick={() => openDetail(donation)}>
                      View Details & Request
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected?.food_name ?? "Donation details"}
        {...(selected
          ? { description: `${selected.restaurant_name ?? "Restaurant"} • ${selected.food_category}` }
          : {})}
      >
        {selected ? (
          <div className="space-y-4 text-sm">
            <img
              src={getMealImage(selected.food_name, selected.food_category)}
              alt={selected.food_name}
              className="h-40 w-full rounded-xl border object-cover"
            />
            <p className="text-muted-foreground">{selected.description}</p>
            <dl className="grid grid-cols-2 gap-3 rounded-xl border bg-surface p-3 text-xs">
              <div>
                <dt className="text-muted-foreground">Quantity</dt>
                <dd className="font-semibold text-foreground">
                  {formatQuantity(selected.quantity, selected.unit)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Storage condition</dt>
                <dd className="font-semibold text-foreground">{selected.storage_condition}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Prepared at</dt>
                <dd className="font-semibold text-foreground">
                  {formatDateTime(selected.prepared_at)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Pickup deadline</dt>
                <dd className="font-semibold text-foreground">
                  {formatDateTime(selected.pickup_deadline)}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-muted-foreground">Pickup location</dt>
                <dd className="font-semibold text-foreground">{selected.location}</dd>
              </div>
            </dl>

            {selectedMatch ? (
              <div className="rounded-xl border p-3 text-xs space-y-1">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <Info className="size-3.5 text-secondary" aria-hidden="true" />
                  Your eligibility ({activeNgo.organization_name})
                </p>
                <ul className="list-disc pl-4 text-muted-foreground">
                  {selectedMatch.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="space-y-3 border-t pt-3">
              <FormField label={`Requested quantity (${selected.unit})`}>
                {(control) => (
                  <Input
                    {...control}
                    type="number"
                    min="1"
                    max={selected.quantity}
                    value={requestedQty}
                    onChange={(e) => setRequestedQty(e.target.value)}
                  />
                )}
              </FormField>
              <FormField label="Pickup note (optional)">
                {(control) => (
                  <Textarea
                    {...control}
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Collection time or container details."
                  />
                )}
              </FormField>
              {feedback?.tone === "err" ? (
                <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                  {feedback.message}
                </p>
              ) : null}
              <div className="flex flex-wrap justify-end gap-2">
                <Button variant="outline" onClick={() => setSelected(null)}>
                  Cancel
                </Button>
                <Button onClick={handleRequest}>
                  <Send aria-hidden="true" />
                  Submit Request
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
