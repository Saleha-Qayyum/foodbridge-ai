import { createFileRoute } from "@tanstack/react-router";

import { RoleOverview } from "@/components/dashboard/RoleOverview";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/ngo/")({
  head: () => ({
    meta: pageMeta(
      "NGO dashboard",
      "NGO area of FoodBridge AI: find and collect surplus-food donations.",
    ),
  }),
  component: NGODashboard,
});

function NGODashboard() {
  return <RoleOverview role="ngo" />;
}
