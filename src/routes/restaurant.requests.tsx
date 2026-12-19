import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/requests")({
  head: () => ({
    meta: pageMeta(
      "NGO Requests \u2014 Restaurant",
      "Review requests from NGOs for your surplus-food donations.",
    ),
  }),
  component: NgoRequestsPage,
});

function NgoRequestsPage() {
  return (
    <SectionPlaceholder
      role="restaurant"
      path="/restaurant/requests"
      planned={[
        "Incoming requests from NGOs for each donation.",
        "Accept or decline a request and confirm the handover.",
      ]}
    />
  );
}
