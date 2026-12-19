import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/buyer/orders")({
  head: () => ({
    meta: pageMeta("My Orders \u2014 Buyer", "Your reserved offers, planned for a later phase."),
  }),
  component: MyOrdersPage,
});

function MyOrdersPage() {
  return (
    <SectionPlaceholder
      role="buyer"
      path="/buyer/orders"
      planned={["Offers you have reserved and their pickup details."]}
    />
  );
}
