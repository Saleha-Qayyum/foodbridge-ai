import { createFileRoute } from "@tanstack/react-router";

import { RoleOverview } from "@/components/dashboard/RoleOverview";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/buyer/")({
  head: () => ({
    meta: pageMeta(
      "Buyer dashboard",
      "Buyer area of FoodBridge AI: discounted surplus-food offers, planned for a later phase.",
    ),
  }),
  component: BuyerDashboard,
});

function BuyerDashboard() {
  return <RoleOverview role="buyer" />;
}
