import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/ngo/donations")({
  head: () => ({
    meta: pageMeta(
      "Browse Donations \u2014 NGO",
      "Browse surplus-food donations available to your NGO.",
    ),
  }),
  component: BrowseDonationsPage,
});

function BrowseDonationsPage() {
  return (
    <SectionPlaceholder
      role="ngo"
      path="/ngo/donations"
      planned={[
        "Available donations from restaurants.",
        "Recommended donations, matched by the backend's matching rules.",
      ]}
    />
  );
}
