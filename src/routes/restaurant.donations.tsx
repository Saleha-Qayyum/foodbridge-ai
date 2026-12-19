import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/donations")({
  head: () => ({
    meta: pageMeta(
      "My Donations \u2014 Restaurant",
      "Track the surplus-food donations your restaurant has published.",
    ),
  }),
  component: MyDonationsPage,
});

function MyDonationsPage() {
  return (
    <SectionPlaceholder
      role="restaurant"
      path="/restaurant/donations"
      planned={[
        "A table of your donations with their current status.",
        "Filters for available, requested, accepted and completed donations.",
      ]}
    />
  );
}
