import { createFileRoute } from "@tanstack/react-router";

import { DashboardLayout } from "@/layouts/DashboardLayout";

// Layout route for the Buyer area: every /buyer/* page renders inside it.
export const Route = createFileRoute("/buyer")({
  component: BuyerLayout,
});

function BuyerLayout() {
  return <DashboardLayout role="buyer" />;
}
