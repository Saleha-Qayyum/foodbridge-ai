import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/buyer/profile")({
  head: () => ({
    meta: pageMeta("Profile \u2014 Buyer", "Your buyer details, planned for a later phase."),
  }),
  component: BuyerProfilePage,
});

function BuyerProfilePage() {
  return (
    <SectionPlaceholder
      role="buyer"
      path="/buyer/profile"
      planned={["Your contact details and preferences."]}
    />
  );
}
