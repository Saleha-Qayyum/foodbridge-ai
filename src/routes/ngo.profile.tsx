import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Save } from "lucide-react";

import { FormField } from "@/components/common/FormField";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { FOOD_CATEGORIES } from "@/types/prd";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/ngo/profile")({
  head: () => ({
    meta: pageMeta(
      "My Profile — FoodBridge AI",
      "Update accepted food categories, collection capacity, and availability for matching.",
    ),
  }),
  component: NgoProfilePage,
});

function NgoProfilePage() {
  const { activeNgo, updateNgoProfile } = useFoodBridge();

  const [orgName, setOrgName] = useState(activeNgo.organization_name);
  const [location, setLocation] = useState(activeNgo.location);
  const [capacity, setCapacity] = useState(String(activeNgo.capacity));
  const [availability, setAvailability] = useState(activeNgo.availability);
  const [categories, setCategories] = useState<string[]>(activeNgo.accepted_categories);
  const [saved, setSaved] = useState(false);

  function toggleCategory(cat: string) {
    setSaved(false);
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat],
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    updateNgoProfile({
      organization_name: orgName.trim() || activeNgo.organization_name,
      location: location.trim() || activeNgo.location,
      capacity: Math.max(1, Number(capacity) || 1),
      availability,
      accepted_categories: categories,
    });
    setSaved(true);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="NGO"
        title="My Profile"
        description="These preferences feed directly into the deterministic NGO eligibility and ranking engine."
      />

      <form onSubmit={handleSubmit}>
        <Card className="space-y-5 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Organisation name" required>
              {(control) => (
                <Input
                  {...control}
                  value={orgName}
                  onChange={(e) => {
                    setOrgName(e.target.value);
                    setSaved(false);
                  }}
                />
              )}
            </FormField>
            <FormField label="Location" required>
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
            <FormField label="Collection capacity (units per pickup)" required>
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min="1"
                  value={capacity}
                  onChange={(e) => {
                    setCapacity(e.target.value);
                    setSaved(false);
                  }}
                />
              )}
            </FormField>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-foreground">Accepted food categories</legend>
            <div className="flex flex-wrap gap-2">
              {FOOD_CATEGORIES.map((cat) => {
                const active = categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-secondary text-secondary-foreground"
                        : "border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="flex items-center gap-3 rounded-xl border bg-surface p-4 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={availability}
              onChange={(e) => {
                setAvailability(e.target.checked);
                setSaved(false);
              }}
              className="size-4 accent-secondary"
            />
            <span>Available to receive donation matches and collect before deadlines</span>
          </label>

          {saved ? (
            <p className="rounded-lg border border-secondary/30 bg-secondary-soft/40 px-3 py-2 text-sm text-foreground">
              NGO profile updated. Match eligibility scores now reflect these settings.
            </p>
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
