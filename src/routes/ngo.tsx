import { createFileRoute } from "@tanstack/react-router";

import { DashboardLayout } from "@/layouts/DashboardLayout";

// Layout route for the NGO area: every /ngo/* page renders inside it.
export const Route = createFileRoute("/ngo")({
  component: NGOLayout,
});

function NGOLayout() {
  return <DashboardLayout role="ngo" />;
}
