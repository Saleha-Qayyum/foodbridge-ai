import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/offers")({
  head: () => ({
    meta: pageMeta(
      "Discounted Offers \u2014 Restaurant",
      "Discounted surplus-food offers for buyers, planned for a later phase.",
    ),
  }),
  component: DiscountedOffersPage,
});

function DiscountedOffersPage() {
  return (
    <SectionPlaceholder
      role="restaurant"
      path="/restaurant/offers"
      planned={[
        "Discounted offers for buyers, kept separate from free donations.",
        "No payment processing is included.",
      ]}
    />
  );
}
