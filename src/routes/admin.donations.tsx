import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/admin/donations")({
  head: () => ({
    meta: pageMeta("Donations \u2014 Admin", "All donation records across FoodBridge AI."),
  }),
  component: AdminDonationsPage,
});

function AdminDonationsPage() {
  return (
    <SectionPlaceholder
      role="admin"
      path="/admin/donations"
      planned={["Every donation record across restaurants.", "Clear indicators for demo records."]}
    />
  );
}
