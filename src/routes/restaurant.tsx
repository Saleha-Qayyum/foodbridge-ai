import { createFileRoute } from "@tanstack/react-router";

import { DashboardLayout } from "@/layouts/DashboardLayout";

// Layout route for the Restaurant area: every /restaurant/* page renders inside it.
export const Route = createFileRoute("/restaurant")({
  component: RestaurantLayout,
});

function RestaurantLayout() {
  return <DashboardLayout role="restaurant" />;
}
