import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Card } from "@/components/ui/card";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { formatDateTime, formatQuantity, formatStatus } from "@/utils/formatters";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/admin/donations")({
  head: () => ({
    meta: pageMeta(
      "All Donations — Admin | FoodBridge AI",
      "Monitor all surplus-food donation records across restaurants.",
    ),
  }),
  component: AdminDonationsPage,
});

function AdminDonationsPage() {
  const { donations } = useFoodBridge();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin"
        title="Donations"
        description="Read-only overview of all donation records on the platform."
      />

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b bg-surface text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Food</th>
              <th className="px-4 py-3">Restaurant</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Deadline</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {donations.map((d) => (
              <tr key={d.id} className="hover:bg-surface/50">
                <td className="px-4 py-3 font-medium text-foreground">{d.food_name}</td>
                <td className="px-4 py-3 text-muted-foreground">{d.restaurant_name ?? d.restaurant_id}</td>
                <td className="px-4 py-3 text-muted-foreground">{d.food_category}</td>
                <td className="px-4 py-3">{formatQuantity(d.quantity, d.unit)}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">
                  {formatDateTime(d.pickup_deadline)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge
                    tone={
                      d.status === "available" || d.status === "distributed"
                        ? "green"
                        : d.status === "requested" || d.status === "ready_for_pickup"
                          ? "saffron"
                          : "coral"
                    }
                  >
                    {formatStatus(d.status)}
                  </StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
