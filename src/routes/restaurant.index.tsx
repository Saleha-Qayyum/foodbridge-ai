import { createFileRoute } from "@tanstack/react-router";

import { RoleOverview } from "@/components/dashboard/RoleOverview";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/")({
  head: () => ({
    meta: pageMeta(
      "Restaurant dashboard",
      "Restaurant area of FoodBridge AI: donate surplus food to NGOs.",
    ),
  }),
  component: RestaurantDashboard,
});

function RestaurantDashboard() {
  return <RoleOverview role="restaurant" />;
}
