import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/ngo/profile")({
  head: () => ({
    meta: pageMeta("My Profile \u2014 NGO", "Your NGO's details and collection capacity."),
  }),
  component: NgoProfilePage,
});

function NgoProfilePage() {
  return (
    <SectionPlaceholder
      role="ngo"
      path="/ngo/profile"
      planned={["Organisation details and service area.", "A summary of collection capacity."]}
    />
  );
}
