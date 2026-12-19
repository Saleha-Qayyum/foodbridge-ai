import { createFileRoute } from "@tanstack/react-router";
import { Activity } from "lucide-react";

import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Card } from "@/components/ui/card";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { formatDateTime } from "@/utils/formatters";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/admin/activity")({
  head: () => ({
    meta: pageMeta(
      "Activity — Admin | FoodBridge AI",
      "Recent platform activity across donations, requests, offers, and orders.",
    ),
  }),
  component: AdminActivityPage,
});

function AdminActivityPage() {
  const { activity } = useFoodBridge();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin"
        title="Activity"
        description="Chronological log of recent platform actions across every role."
      />

      <Card className="divide-y">
        {activity.map((event) => (
          <div key={event.id} className="flex flex-wrap items-start justify-between gap-3 p-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary-soft text-secondary-soft-foreground">
                <Activity className="size-4" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sm text-foreground">{event.action}</span>
                  <StatusBadge tone="neutral">{event.actor_role}</StatusBadge>
                </div>
                <p className="text-sm text-muted-foreground">{event.detail}</p>
                <p className="text-xs text-muted-foreground">{event.actor_name}</p>
              </div>
            </div>
            <time className="text-xs text-muted-foreground">{formatDateTime(event.timestamp)}</time>
          </div>
        ))}
      </Card>
    </div>
  );
}
