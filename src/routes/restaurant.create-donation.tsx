import { createFileRoute } from "@tanstack/react-router";

import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/create-donation")({
  head: () => ({
    meta: pageMeta(
      "Create Donation \u2014 Restaurant",
      "Describe surplus food and publish it as a free donation for NGOs.",
    ),
  }),
  component: CreateDonationPage,
});

function CreateDonationPage() {
  return (
    <SectionPlaceholder
      role="restaurant"
      path="/restaurant/create-donation"
      planned={[
        "A donation form: food name, category, quantity, storage, location and pickup deadline.",
        "AI-assisted extraction from a plain-language description, once the backend endpoint is agreed.",
        "Human review and confirmation before anything is published.",
      ]}
    />
  );
}
