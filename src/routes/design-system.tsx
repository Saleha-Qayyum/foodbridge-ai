import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Leaf, Package, Plus } from "lucide-react";

import { DemoBadge } from "@/components/common/DemoBadge";
import { EmptyState, ErrorState, LoadingState } from "@/components/common/FeedbackStates";
import { FormField } from "@/components/common/FormField";
import { Modal } from "@/components/common/Modal";
import { PageHeader } from "@/components/common/PageHeader";
import { PriorityBadge } from "@/components/common/PriorityBadge";
import { StatCard } from "@/components/common/StatCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useDisclosure } from "@/hooks/useDisclosure";
import { PublicLayout } from "@/layouts/PublicLayout";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: pageMeta(
      "Design system",
      "Colours, type, buttons, cards, badges, form fields, modals and page states used across FoodBridge AI.",
    ),
  }),
  component: DesignSystemPage,
});

const swatches = [
  { name: "Cream background", className: "bg-background" },
  { name: "Card", className: "bg-card" },
  { name: "Surface", className: "bg-surface" },
  { name: "Terracotta", className: "bg-primary" },
  { name: "Terracotta soft", className: "bg-primary-soft" },
  { name: "Botanical green", className: "bg-secondary" },
  { name: "Green soft", className: "bg-secondary-soft" },
  { name: "Saffron", className: "bg-saffron" },
  { name: "Saffron soft", className: "bg-saffron-soft" },
  { name: "Muted", className: "bg-muted" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function DesignSystemPage() {
  const modal = useDisclosure();
  const [quantity, setQuantity] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const quantityError =
    submitted && quantity.trim() === "" ? "Enter how much food is available." : undefined;

  return (
    <PublicLayout>
      <div className="mx-auto max-w-[1280px] space-y-12 px-4 py-10 md:px-8 md:py-14">
        <PageHeader
          eyebrow="Foundation"
          title="Design system"
          description="The shared building blocks every FoodBridge AI screen is made from. Use the theme button in the header to check each one in light and dark."
        />

        <Section title="Colours">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {swatches.map((swatch) => (
              <div key={swatch.name} className="overflow-hidden rounded-2xl border bg-card">
                <div className={`h-16 border-b ${swatch.className}`} />
                <p className="px-3 py-2 text-xs font-semibold">{swatch.name}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Typography">
          <Card className="space-y-3 p-6">
            <p className="font-display text-4xl font-bold tracking-tight">Sora for headings</p>
            <p className="font-display text-2xl font-semibold">Section heading</p>
            <p className="text-base leading-relaxed">
              DM Sans for body text: clear and easy to scan in lists, forms and tables.
            </p>
            <p className="text-sm text-muted-foreground">
              Smaller supporting text in a muted tone.
            </p>
          </Card>
        </Section>

        <Section title="Buttons">
          <Card className="flex flex-wrap items-center gap-3 p-6">
            <Button>
              <Plus aria-hidden="true" />
              Primary
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="soft">Soft</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button disabled>Disabled</Button>
            <Button size="lg">Large</Button>
            <Button size="sm">Small</Button>
          </Card>
        </Section>

        <Section title="Badges">
          <Card className="flex flex-wrap items-center gap-3 p-6">
            <StatusBadge tone="green" icon={<Leaf />}>
              Available
            </StatusBadge>
            <StatusBadge tone="saffron">Requested</StatusBadge>
            <StatusBadge tone="coral">Accepted</StatusBadge>
            <StatusBadge tone="neutral">Completed</StatusBadge>
            <StatusBadge tone="danger">Expired</StatusBadge>
            <DemoBadge />
            <PriorityBadge priority="P0" />
            <PriorityBadge priority="P1" />
          </Card>
        </Section>

        <Section title="Cards">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              label="Stat card"
              value="42"
              hint="Example figure, not real data"
              icon={Package}
              tone="coral"
            />
            <StatCard
              label="Stat card"
              value="7"
              hint="Example figure, not real data"
              icon={Leaf}
              tone="green"
            />
            <Card>
              <CardHeader>
                <CardTitle>Content card</CardTitle>
                <CardDescription>Title, description and any content.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Cards sit on the cream background with a soft outline.
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section title="Form fields">
          <Card className="p-6">
            <form
              noValidate
              className="grid gap-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <FormField label="Food name" hint="As you would describe it to a collector.">
                {(control) => <Input {...control} placeholder="e.g. Vegetable biryani" />}
              </FormField>
              <FormField
                label="Quantity"
                required
                {...(quantityError ? { error: quantityError } : {})}
              >
                {(control) => (
                  <Input
                    {...control}
                    inputMode="numeric"
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    placeholder="e.g. 40"
                  />
                )}
              </FormField>
              <FormField label="Storage condition">
                {(control) => (
                  <Select>
                    <SelectTrigger {...control}>
                      <SelectValue placeholder="Choose one" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hot">Kept hot</SelectItem>
                      <SelectItem value="chilled">Chilled</SelectItem>
                      <SelectItem value="ambient">Room temperature</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </FormField>
              <FormField label="Description">
                {(control) => (
                  <Textarea {...control} rows={3} placeholder="Anything a collector should know" />
                )}
              </FormField>
              <div className="md:col-span-2">
                <Button type="submit">Check required fields</Button>
                <p className="mt-2 text-sm text-muted-foreground">
                  This example only shows validation styling. Nothing is saved or sent.
                </p>
              </div>
            </form>
          </Card>
        </Section>

        <Section title="Modal">
          <Card className="p-6">
            <Button variant="outline" onClick={modal.open}>
              Open example modal
            </Button>
          </Card>
          <Modal
            open={modal.isOpen}
            onOpenChange={modal.setIsOpen}
            title="Example modal"
            description="Modals confirm an action or collect a small amount of information."
            footer={
              <>
                <Button variant="ghost" onClick={modal.close}>
                  Cancel
                </Button>
                <Button onClick={modal.close}>Got it</Button>
              </>
            }
          />
        </Section>

        <Section title="Loading, empty and error states">
          <div className="grid gap-5 lg:grid-cols-3">
            <LoadingState label="Example loading state" />
            <EmptyState title="Nothing here yet" description="Shown when a list has no records." />
            <ErrorState
              description="Shown when a request fails, with a way to try again."
              onRetry={() => {}}
            />
          </div>
        </Section>
      </div>
    </PublicLayout>
  );
}
