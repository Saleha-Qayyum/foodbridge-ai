import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PlusCircle, Tag } from "lucide-react";

import { EmptyState } from "@/components/common/FeedbackStates";
import { FormField } from "@/components/common/FormField";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { formatDateTime, formatQuantity, formatStatus } from "@/utils/formatters";
import { getMealImage } from "@/utils/mealImages";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/offers")({
  head: () => ({
    meta: pageMeta(
      "Discounted Offers (P1) — FoodBridge AI",
      "Create separate discounted surplus-food offers for buyers and manage demo orders.",
    ),
  }),
  component: RestaurantOffersPage,
});

function RestaurantOffersPage() {
  const {
    offers,
    orders,
    activeRestaurant,
    createOffer,
    transitionOrderStatus,
    getNextOrderStatuses,
  } = useFoodBridge();

  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState("10");
  const [unit, setUnit] = useState("portion");
  const [originalPrice, setOriginalPrice] = useState("12");
  const [offerPrice, setOfferPrice] = useState("4.5");
  const [availableFrom, setAvailableFrom] = useState("");
  const [pickupDeadline, setPickupDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [feedback, setFeedback] = useState<{ tone: "ok" | "err"; message: string } | null>(null);

  const myOffers = offers.filter((o) => o.restaurant_id === activeRestaurant.id);
  const myOfferIds = new Set(myOffers.map((o) => o.id));
  const incomingOrders = orders.filter((o) => myOfferIds.has(o.offer_id));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const res = createOffer({
      food_name: foodName,
      quantity: Number(quantity),
      unit,
      original_price: Number(originalPrice),
      offer_price: Number(offerPrice),
      available_from: availableFrom ? new Date(availableFrom).toISOString() : new Date().toISOString(),
      pickup_deadline: pickupDeadline
        ? new Date(pickupDeadline).toISOString()
        : new Date(Date.now() + 4 * 3600_000).toISOString(),
      description,
    });
    if (res.ok) {
      setFeedback({ tone: "ok", message: "Discounted offer published in the separate Offers area." });
      setFoodName("");
      setDescription("");
    } else {
      setFeedback({ tone: "err", message: res.error ?? "Could not create offer." });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Restaurant • Secondary Pathway"
        title="Discounted Offers"
        description="Discounted offers for buyers. This workflow is kept strictly separate from free NGO donations."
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

      <form onSubmit={handleSubmit}>
        <Card className="space-y-4 p-6">
          <h2 className="text-lg font-semibold">Create Discounted Offer (not a donation)</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <FormField label="Food name" required>
              {(control) => (
                <Input
                  {...control}
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  placeholder="e.g., Evening meal box"
                />
              )}
            </FormField>
            <FormField label="Quantity" required>
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              )}
            </FormField>
            <FormField label="Unit" required>
              {(control) => (
                <Input {...control} value={unit} onChange={(e) => setUnit(e.target.value)} />
              )}
            </FormField>
            <FormField label="Original price ($)" required>
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                />
              )}
            </FormField>
            <FormField label="Offer price ($)" required>
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(e.target.value)}
                />
              )}
            </FormField>
            <FormField label="Available from">
              {(control) => (
                <Input
                  {...control}
                  type="datetime-local"
                  value={availableFrom}
                  onChange={(e) => setAvailableFrom(e.target.value)}
                />
              )}
            </FormField>
            <FormField label="Pickup deadline">
              {(control) => (
                <Input
                  {...control}
                  type="datetime-local"
                  value={pickupDeadline}
                  onChange={(e) => setPickupDeadline(e.target.value)}
                />
              )}
            </FormField>
          </div>
          <FormField label="Description">
            {(control) => (
              <Textarea
                {...control}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                placeholder="Short note for buyers."
              />
            )}
          </FormField>
          <Button type="submit">
            <PlusCircle aria-hidden="true" />
            Publish Discounted Offer
          </Button>
        </Card>
      </form>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Active Offers ({myOffers.length})</h2>
        {myOffers.length === 0 ? (
          <EmptyState
            icon={Tag}
            title="No offers yet"
            description="Create a discounted offer above to make it visible to buyers."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {myOffers.map((offer, index) => (
              <Card key={offer.id} className="overflow-hidden">
                <img
                  src={getMealImage(offer.food_name, undefined, index)}
                  alt={offer.food_name}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold">{offer.food_name}</h3>
                    <StatusBadge tone="saffron">{formatStatus(offer.status)}</StatusBadge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {formatQuantity(offer.quantity, offer.unit)} •{" "}
                    <strong className="text-foreground">${offer.offer_price.toFixed(2)}</strong>{" "}
                    <span className="line-through">${offer.original_price.toFixed(2)}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Pickup by {formatDateTime(offer.pickup_deadline)}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Buyer Orders ({incomingOrders.length})</h2>
        {incomingOrders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No buyer orders yet.</p>
        ) : (
          <div className="space-y-3">
            {incomingOrders.map((order) => {
              const offer = offers.find((o) => o.id === order.offer_id);
              const next = getNextOrderStatuses(order.status);
              return (
                <Card key={order.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{offer?.food_name ?? order.offer_id}</span>
                      <StatusBadge tone={order.status === "completed" ? "green" : "coral"}>
                        {formatStatus(order.status)}
                      </StatusBadge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {order.buyer_name} • Qty {order.quantity}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {next.map((status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant={status === "rejected" || status === "cancelled" ? "outline" : "default"}
                        onClick={() => {
                          const res = transitionOrderStatus(order.id, status);
                          setFeedback({
                            tone: res.ok ? "ok" : "err",
                            message: res.ok
                              ? `Order moved to ${formatStatus(status)}.`
                              : (res.error ?? "Failed."),
                          });
                        }}
                      >
                        {formatStatus(status)}
                      </Button>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
