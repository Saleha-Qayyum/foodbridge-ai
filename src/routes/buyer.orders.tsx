import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardList } from "lucide-react";

import { EmptyState } from "@/components/common/FeedbackStates";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { formatDateTime, formatStatus } from "@/utils/formatters";
import { getMealImage } from "@/utils/mealImages";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/buyer/orders")({
  head: () => ({
    meta: pageMeta(
      "My Orders (P1) — FoodBridge AI",
      "Track the status of your demo discounted-offer orders.",
    ),
  }),
  component: BuyerOrdersPage,
});

function BuyerOrdersPage() {
  const { orders, offers } = useFoodBridge();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Buyer"
        title="My Orders"
        description="Order lifecycle: Reserved → Confirmed → Ready for Pickup → Completed."
        actions={
          <Button asChild variant="outline">
            <Link to="/buyer/offers">Browse Offers</Link>
          </Button>
        }
      />

      {orders.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No demo orders yet"
          description="Reserve an active discounted offer under Browse Offers."
        />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const offer = offers.find((o) => o.id === order.offer_id);
            return (
              <Card key={order.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div className="flex items-center gap-3">
                  <img
                    src={getMealImage(offer?.food_name ?? "")}
                    alt={offer?.food_name ?? "Ordered meal"}
                    className="size-16 shrink-0 rounded-xl border object-cover"
                  />
                  <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold">{offer?.food_name ?? order.offer_id}</h2>
                    <StatusBadge
                      tone={
                        order.status === "completed"
                          ? "green"
                          : order.status === "rejected" || order.status === "cancelled"
                            ? "neutral"
                            : "saffron"
                      }
                    >
                      {formatStatus(order.status)}
                    </StatusBadge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Quantity: {order.quantity} {offer?.unit ?? "item"} •{" "}
                    {offer ? `Total demo value: $${(offer.offer_price * order.quantity).toFixed(2)}` : ""}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Placed {formatDateTime(order.created_at)}
                  </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
