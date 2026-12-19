import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, ShoppingBag, Store } from "lucide-react";

import { EmptyState } from "@/components/common/FeedbackStates";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { formatDateTime, formatQuantity, formatStatus } from "@/utils/formatters";
import { getMealImage } from "@/utils/mealImages";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/buyer/offers")({
  head: () => ({
    meta: pageMeta(
      "Browse Offers (P1) — FoodBridge AI",
      "Browse separate discounted surplus-food offers and submit a demo order.",
    ),
  }),
  component: BuyerOffersPage,
});

function BuyerOffersPage() {
  const { offers, placeDemoOrder } = useFoodBridge();
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ tone: "ok" | "err"; message: string } | null>(null);

  const activeOffers = offers.filter((o) => o.status === "active");

  function handleReserve(offerId: string, maxQty: number) {
    const qty = Number(quantities[offerId] ?? "1");
    if (!(qty > 0) || qty > maxQty) {
      setFeedback({ tone: "err", message: `Choose a quantity between 1 and ${maxQty}.` });
      return;
    }
    const res = placeDemoOrder(offerId, qty);
    if (res.ok) {
      setFeedback({
        tone: "ok",
        message: "Order submitted! Track it under My Orders.",
      });
    } else {
      setFeedback({ tone: "err", message: res.error ?? "Could not place demo order." });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Buyer"
        title="Browse Offers"
        description="Discounted surplus offers from restaurants. Kept separate from free NGO donations."
        actions={
          <Button asChild variant="outline">
            <Link to="/buyer/orders">My Orders</Link>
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

      {activeOffers.length === 0 ? (
        <EmptyState
          icon={Store}
          title="No active discounted offers"
          description="Check back later or publish a discounted offer from the Restaurant area."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {activeOffers.map((offer, index) => (
            <Card key={offer.id} className="flex flex-col overflow-hidden transition-shadow hover:shadow-ambient">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                <img
                  src={getMealImage(offer.food_name, undefined, index)}
                  alt={offer.food_name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3">
                  <StatusBadge tone="saffron">{formatStatus(offer.status)}</StatusBadge>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 space-y-3">
                <div>
                  <h2 className="text-lg font-semibold">{offer.food_name}</h2>
                  <p className="text-xs text-muted-foreground">{offer.restaurant_name}</p>
                </div>
                <p className="text-sm text-muted-foreground flex-1">{offer.description}</p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p className="text-sm">
                    <strong className="text-foreground">${offer.offer_price.toFixed(2)}</strong>{" "}
                    <span className="line-through">${offer.original_price.toFixed(2)}</span> •{" "}
                    {formatQuantity(offer.quantity, offer.unit)} available
                  </p>
                  <p className="flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" />
                    Pickup by {formatDateTime(offer.pickup_deadline)}
                  </p>
                </div>
                <div className="flex items-center gap-2 border-t pt-3">
                  <Input
                    type="number"
                    min="1"
                    max={offer.quantity}
                    value={quantities[offer.id] ?? "1"}
                    onChange={(e) =>
                      setQuantities((prev) => ({ ...prev, [offer.id]: e.target.value }))
                    }
                    className="w-24"
                    aria-label="Order quantity"
                  />
                  <Button className="flex-1" onClick={() => handleReserve(offer.id, offer.quantity)}>
                    <ShoppingBag aria-hidden="true" />
                    Place Order
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
