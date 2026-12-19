import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/buyer/offers")({
  head: () => ({
    meta: pageMeta(
      "Browse Offers \u2014 Buyer",
      "Discounted surplus-food offers, planned for a later phase.",
    ),
  }),
  component: BrowseOffersPage,
});

function BrowseOffersPage() {
  return (
    <SectionPlaceholder
      role="buyer"
      path="/buyer/offers"
      planned={["Discounted offers from restaurants.", "No payment processing is included."]}
    />
  );
}
