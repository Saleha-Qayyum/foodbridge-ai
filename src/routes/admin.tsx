import { createFileRoute } from "@tanstack/react-router";

import { DashboardLayout } from "@/layouts/DashboardLayout";

// Layout route for the Admin area: every /admin/* page renders inside it.
export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  return <DashboardLayout role="admin" />;
}
