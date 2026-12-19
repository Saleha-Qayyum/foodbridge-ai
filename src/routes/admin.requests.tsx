import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/admin/requests")({
  head: () => ({
    meta: pageMeta("Requests \u2014 Admin", "All NGO donation requests across FoodBridge AI."),
  }),
  component: AdminRequestsPage,
});

function AdminRequestsPage() {
  return (
    <SectionPlaceholder
      role="admin"
      path="/admin/requests"
      planned={["Every NGO request and its status."]}
    />
  );
}
