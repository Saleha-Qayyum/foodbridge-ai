import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Info, Sparkles } from "lucide-react";

import { FormField } from "@/components/common/FormField";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { FOOD_CATEGORIES, type ExtractionSuggestion } from "@/types/prd";
import { extractDonationFromText } from "@/utils/localExtractor";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/restaurant/create-donation")({
  head: () => ({
    meta: pageMeta(
      "Create Donation — FoodBridge AI",
      "Describe surplus food in plain language, review extracted fields, and publish a donation listing.",
    ),
  }),
  component: CreateDonationPage,
});

function toDateTimeLocal(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 16);
}

function CreateDonationPage() {
  const navigate = useNavigate();
  const { createDonation, activeRestaurant } = useFoodBridge();

  const [rawText, setRawText] = useState("");
  const [extraction, setExtraction] = useState<ExtractionSuggestion | null>(null);
  const [foodName, setFoodName] = useState("");
  const [foodCategory, setFoodCategory] = useState<string>("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("box");
  const [description, setDescription] = useState("");
  const [preparedAt, setPreparedAt] = useState("");
  const [storageCondition, setStorageCondition] = useState("");
  const [location, setLocation] = useState(activeRestaurant.location);
  const [pickupDeadline, setPickupDeadline] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  function handleAnalyze() {
    setError(null);
    if (!rawText.trim()) {
      setError("Enter a short description of your surplus food first, or fill the form manually.");
      return;
    }
    const result = extractDonationFromText(rawText);
    setExtraction(result);
    if (result.food_name) setFoodName(result.food_name);
    if (result.food_category) setFoodCategory(result.food_category);
    if (result.quantity !== null) setQuantity(String(result.quantity));
    if (result.unit) setUnit(result.unit);
    if (result.description) setDescription(result.description);
    if (result.storage_condition) setStorageCondition(result.storage_condition);
    if (result.location) setLocation(result.location);
    if (result.prepared_at) setPreparedAt(toDateTimeLocal(result.prepared_at));
    if (result.pickup_deadline) setPickupDeadline(toDateTimeLocal(result.pickup_deadline));
    setConfirmed(false);
  }

  function handleSampleFill() {
    setRawText(
      "30 vegetable biryani boxes prepared this afternoon, hot-held above 60C in insulated crates, pickup at Riverside District Block B before 9:00 PM.",
    );
    setError(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!confirmed) {
      setError("Please check the confirmation box after reviewing all fields before publishing.");
      return;
    }

    const result = createDonation({
      food_name: foodName,
      food_category: foodCategory,
      quantity: Number(quantity),
      unit,
      description,
      prepared_at: preparedAt ? new Date(preparedAt).toISOString() : "",
      storage_condition: storageCondition,
      location,
      pickup_deadline: pickupDeadline ? new Date(pickupDeadline).toISOString() : "",
    });

    if (!result.ok || !result.data) {
      setError(result.error ?? "Could not publish donation.");
      return;
    }

    setSuccessId(result.data.id);
  }

  const missingList: string[] = [];
  if (!foodName.trim()) missingList.push("food_name");
  if (!foodCategory.trim()) missingList.push("food_category");
  if (!(Number(quantity) > 0)) missingList.push("quantity");
  if (!unit.trim()) missingList.push("unit");
  if (!preparedAt.trim()) missingList.push("prepared_at");
  if (!storageCondition.trim()) missingList.push("storage_condition");
  if (!location.trim()) missingList.push("location");
  if (!pickupDeadline.trim()) missingList.push("pickup_deadline");

  if (successId) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Restaurant"
          title="Donation published"
          description="Your surplus listing is now live as Available and eligible NGOs can be matched."
        />
        <Card className="space-y-4 p-6">
          <div className="flex items-center gap-3 text-secondary">
            <CheckCircle2 className="size-6" aria-hidden="true" />
            <h2 className="text-lg font-semibold">Saved as Available ({successId})</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Open My Donations to view deterministic NGO match recommendations or track pickup status.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate({ to: "/restaurant/donations" })}>
              View My Donations & Matches
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSuccessId(null);
                setRawText("");
                setExtraction(null);
                setFoodName("");
                setFoodCategory("");
                setQuantity("");
                setDescription("");
                setPreparedAt("");
                setStorageCondition("");
                setPickupDeadline("");
                setConfirmed(false);
              }}
            >
              Create Another Donation
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Restaurant • Free Donation"
        title="Create Donation"
        description="Enter a plain-language description, review extracted suggestions, and confirm all required fields before publishing."
      />

      <Card className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 border-saffron/40 bg-saffron-soft/40 p-4 text-sm">
        <Info className="mt-0.5 size-4 text-saffron-soft-foreground" aria-hidden="true" />
        <p className="text-foreground">
          <strong>Important:</strong> FoodBridge AI does not certify food as safe, fresh, or
          suitable for consumption. Extracted values are suggestions only and never invent missing
          quantities, times, or storage details.
        </p>
      </Card>

      <Card className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold">Step 1: Describe surplus food</h2>
            <p className="text-sm text-muted-foreground">
              Uses the extraction assistant to populate structured fields from your description.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={handleSampleFill}>
            Load PRD sample
          </Button>
        </div>

        <Textarea
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          rows={3}
          placeholder="Example: 30 vegetable biryani boxes hot-held in insulated crates, pickup at Riverside District before 9:00 PM..."
        />

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="secondary" onClick={handleAnalyze}>
            <Sparkles aria-hidden="true" />
            Extract structured fields
          </Button>
          <span className="text-xs text-muted-foreground">
            Or skip straight to the form below to enter everything manually.
          </span>
        </div>

        {extraction ? (
          <div className="rounded-xl border bg-surface p-4 text-sm space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone="saffron">AI suggestion</StatusBadge>
              {extraction.missing_fields.length > 0 ? (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive">
                  <AlertTriangle className="size-3.5" aria-hidden="true" />
                  Missing: {extraction.missing_fields.join(", ")}
                </span>
              ) : (
                <span className="text-xs font-medium text-secondary">
                  All fields extracted — please review carefully.
                </span>
              )}
            </div>
            {extraction.uncertain_fields.length > 0 ? (
              <p className="text-xs text-muted-foreground">
                Please double-check uncertain fields:{" "}
                <strong>{extraction.uncertain_fields.join(", ")}</strong>.
              </p>
            ) : null}
          </div>
        ) : null}
      </Card>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Step 2: Review, edit & confirm details</h2>
            {missingList.length > 0 ? (
              <StatusBadge tone="saffron">{missingList.length} required missing</StatusBadge>
            ) : (
              <StatusBadge tone="green">Ready to confirm</StatusBadge>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Food name" required>
              {(control) => (
                <Input
                  {...control}
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  placeholder="e.g., Vegetable biryani boxes"
                />
              )}
            </FormField>

            <FormField label="Food category" required>
              {(control) => (
                <select
                  {...control}
                  value={foodCategory}
                  onChange={(e) => setFoodCategory(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select category…</option>
                  {FOOD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              )}
            </FormField>

            <FormField label="Quantity" required>
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min="1"
                  step="any"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 30"
                />
              )}
            </FormField>

            <FormField label="Unit" required>
              {(control) => (
                <Input
                  {...control}
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="e.g., box, portion, tray, litre, kg"
                />
              )}
            </FormField>

            <FormField label="Preparation time" required>
              {(control) => (
                <Input
                  {...control}
                  type="datetime-local"
                  value={preparedAt}
                  onChange={(e) => setPreparedAt(e.target.value)}
                />
              )}
            </FormField>

            <FormField label="Pickup deadline" required>
              {(control) => (
                <Input
                  {...control}
                  type="datetime-local"
                  value={pickupDeadline}
                  onChange={(e) => setPickupDeadline(e.target.value)}
                />
              )}
            </FormField>

            <FormField label="Storage condition" required>
              {(control) => (
                <Input
                  {...control}
                  value={storageCondition}
                  onChange={(e) => setStorageCondition(e.target.value)}
                  placeholder="e.g., Hot-held above 60°C or Chilled at 4°C"
                />
              )}
            </FormField>

            <FormField label="Pickup location" required>
              {(control) => (
                <Input
                  {...control}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street, building, or pickup point"
                />
              )}
            </FormField>
          </div>

          <FormField label="Description">
            {(control) => (
              <Textarea
                {...control}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Packaging details, allergens, or collection notes."
              />
            )}
          </FormField>

          <label className="flex items-start gap-3 rounded-xl border bg-surface p-4 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-1 size-4 accent-primary"
            />
            <span>
              I have reviewed and confirmed every field above. This is a free surplus donation for
              NGOs (not a discounted sale offer).
            </span>
          </label>

          {error ? (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <Button type="submit" size="lg">
              Confirm & Publish Donation
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => navigate({ to: "/restaurant" })}
            >
              Cancel
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
