import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Save } from "lucide-react";

import { FormField } from "@/components/common/FormField";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/buyer/profile")({
  head: () => ({
    meta: pageMeta("Buyer Profile (P1) — FoodBridge AI", "View or update your demo buyer details."),
  }),
  component: BuyerProfilePage,
});

function BuyerProfilePage() {
  const { buyerProfile, updateBuyerProfile } = useFoodBridge();
  const [name, setName] = useState(buyerProfile.name);
  const [email, setEmail] = useState(buyerProfile.email);
  const [location, setLocation] = useState(buyerProfile.location);
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    updateBuyerProfile({ name, email, location });
    setSaved(true);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Buyer"
        title="Profile"
        description="Manage your buyer contact and pickup area details."
      />

      <form onSubmit={handleSubmit}>
        <Card className="space-y-4 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Full name">
              {(control) => (
                <Input
                  {...control}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSaved(false);
                  }}
                />
              )}
            </FormField>
            <FormField label="Email">
              {(control) => (
                <Input
                  {...control}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSaved(false);
                  }}
                />
              )}
            </FormField>
            <FormField label="Pickup area">
              {(control) => (
                <Input
                  {...control}
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setSaved(false);
                  }}
                />
              )}
            </FormField>
          </div>
          {saved ? (
            <p className="text-sm font-medium text-secondary">Buyer profile saved locally.</p>
          ) : null}
          <Button type="submit">
            <Save aria-hidden="true" />
            Save Profile
          </Button>
        </Card>
      </form>
    </div>
  );
}
