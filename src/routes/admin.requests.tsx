import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Card } from "@/components/ui/card";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { formatDateTime, formatStatus } from "@/utils/formatters";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/admin/requests")({
  head: () => ({
    meta: pageMeta(
      "All Requests — Admin | FoodBridge AI",
      "Monitor all NGO donation requests across the platform.",
    ),
  }),
  component: AdminRequestsPage,
});

function AdminRequestsPage() {
  const { requests, donations } = useFoodBridge();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin"
        title="Requests"
        description="Read-only overview of all NGO donation requests."
      />

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b bg-surface text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3">NGO</th>
              <th className="px-4 py-3">Donation</th>
              <th className="px-4 py-3">Requested Qty</th>
              <th className="px-4 py-3">Submitted</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {requests.map((r) => {
              const donation = donations.find((d) => d.id === r.donation_id);
              return (
                <tr key={r.id} className="hover:bg-surface/50">
                  <td className="px-4 py-3 font-medium text-foreground">{r.ngo_name ?? r.ngo_id}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {donation?.food_name ?? r.donation_id}
                  </td>
                  <td className="px-4 py-3">
                    {r.requested_quantity} {donation?.unit ?? ""}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {formatDateTime(r.created_at)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      tone={
                        r.status === "accepted"
                          ? "green"
                          : r.status === "pending"
                            ? "saffron"
                            : "neutral"
                      }
                    >
                      {formatStatus(r.status)}
                    </StatusBadge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
