import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/ngo/requests")({
  head: () => ({
    meta: pageMeta("My Requests \u2014 NGO", "Follow the status of your NGO's donation requests."),
  }),
  component: MyRequestsPage,
});

function MyRequestsPage() {
  return (
    <SectionPlaceholder
      role="ngo"
      path="/ngo/requests"
      planned={[
        "Your pending, accepted and completed requests.",
        "Collection details for accepted donations.",
      ]}
    />
  );
}
