import { createFileRoute } from "@tanstack/react-router";

import { RoleOverview } from "@/components/dashboard/RoleOverview";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: pageMeta(
      "Admin dashboard",
      "Admin and demo operator area of FoodBridge AI: platform-wide oversight.",
    ),
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  return <RoleOverview role="admin" />;
}
