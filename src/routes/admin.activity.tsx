import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/admin/activity")({
  head: () => ({
    meta: pageMeta("Activity \u2014 Admin", "Recent platform activity across FoodBridge AI."),
  }),
  component: AdminActivityPage,
});

function AdminActivityPage() {
  return (
    <SectionPlaceholder
      role="admin"
      path="/admin/activity"
      planned={["A timeline of recent donations, requests and handovers."]}
    />
  );
}
