import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardCheck,
  Clock,
  HandHeart,
  MapPin,
  MessageSquareText,
  Package,
  ShieldCheck,
  Sparkles,
  Store,
  Tag,
  UtensilsCrossed,
} from "lucide-react";

import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { ROLE_LIST } from "@/config/roles";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { PublicLayout } from "@/layouts/PublicLayout";
import { formatDateTime, formatQuantity, formatStatus } from "@/utils/formatters";
import { getMealImage } from "@/utils/mealImages";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "FoodBridge AI",
      "FoodBridge AI helps restaurants turn surplus food into free donations and matches them with NGOs who can collect in time.",
    ),
  }),
  component: LandingPage,
});

const steps = [
  {
    icon: MessageSquareText,
    tone: "bg-primary-soft text-primary-soft-foreground",
    title: "Describe the surplus",
    text: "A restaurant enters a plain-language note about leftover food, quantity, storage, and pickup window.",
  },
  {
    icon: ClipboardCheck,
    tone: "bg-saffron-soft text-saffron-soft-foreground",
    title: "Review & confirm",
    text: "AI assistance extracts structured fields and flags missing details without guessing. The restaurant reviews before publishing.",
  },
  {
    icon: HandHeart,
    tone: "bg-secondary-soft text-secondary-soft-foreground",
    title: "Match & collect",
    text: "Rule-based matching filters eligible NGOs and explains each match. One NGO is confirmed and handover is tracked.",
  },
];

function LandingPage() {
  const { donations, offers, adminSummary } = useFoodBridge();
  const featuredMeals = donations.slice(0, 3);
  const featuredOffers = offers.filter((o) => o.status === "active").slice(0, 2);

  return (
    <PublicLayout>
      <section className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
        <div>
          <StatusBadge tone="green" icon={<Sparkles />}>
            AI-assisted surplus-food coordination
          </StatusBadge>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
            Good food should reach people, not bins
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            FoodBridge AI connects restaurants with eligible NGOs so edible surplus is rescued
            before pickup deadlines. Free donations come first; discounted offers remain a separate
            pathway.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/restaurant/create-donation">
                Donate surplus food
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/ngo/donations">Browse donations</Link>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            FoodBridge AI does not certify food safety. Restaurants and NGOs verify suitability
            before handover.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-3xl border shadow-ambient">
          <img
            src="/images/hero-meals.jpg"
            alt="Sunlit table of fresh surplus restaurant meals neatly packed for community donation pickup"
            width={1472}
            height={1104}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl border bg-card/95 p-4 backdrop-blur-sm sm:left-auto sm:max-w-xs">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-secondary">
              <Clock className="size-3.5" aria-hidden="true" />
              Evening Pickup Window
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Coordinate verified handovers from Available through Distributed in real time.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Platform snapshot" className="mx-auto max-w-[1280px] px-4 pb-12 md:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
              <Package className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-2xl font-bold text-foreground">
                {adminSummary.total_donations}
              </p>
              <p className="text-xs text-muted-foreground">Active surplus listings</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary-soft-foreground">
              <Store className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-2xl font-bold text-foreground">
                {adminSummary.active_ngos}
              </p>
              <p className="text-xs text-muted-foreground">Active NGO partners</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-saffron-soft text-saffron-soft-foreground">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-2xl font-bold text-foreground">
                {adminSummary.completed_handovers}
              </p>
              <p className="text-xs text-muted-foreground">Completed handovers</p>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 border-y bg-surface">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-8 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            How it works
          </p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">From surplus to handover</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Clear human-in-the-loop steps with rule-based NGO matching and full status tracking.
          </p>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border bg-card p-6">
                <div className="flex items-center justify-between">
                  <span className={`flex size-12 items-center justify-center rounded-xl ${step.tone}`}>
                    <step.icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-3xl font-bold text-border">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="featured-meals" className="mx-auto max-w-[1280px] px-4 py-14 md:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Available tonight
            </p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Featured Surplus Meals</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Free surplus donations ready for eligible NGOs, followed by separate discounted offers
              for buyers.
            </p>
          </div>
          <Link
            to="/ngo/donations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            View all donations
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featuredMeals.map((donation, index) => (
            <article
              key={donation.id}
              className="flex flex-col overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-ambient"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                <img
                  src={getMealImage(donation.food_name, donation.food_category, index)}
                  alt={donation.food_name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3">
                  <StatusBadge tone={donation.status === "available" ? "green" : "saffron"}>
                    {formatStatus(donation.status)}
                  </StatusBadge>
                </div>
                <span className="absolute right-3 top-3 rounded-full border bg-card/95 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
                  Free Donation
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-secondary">
                  <UtensilsCrossed className="size-3.5" aria-hidden="true" />
                  {donation.food_category}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{donation.food_name}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {donation.restaurant_name} • {formatQuantity(donation.quantity, donation.unit)}
                </p>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
                  {donation.description}
                </p>
                <div className="mt-4 space-y-1.5 border-t pt-4 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1.5">
                    <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{donation.location}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                    Pickup by {formatDateTime(donation.pickup_deadline)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {featuredOffers.length > 0 ? (
          <div className="mt-10 rounded-2xl border bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Tag className="size-4 text-saffron-soft-foreground" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">Discounted Surplus Offers</h3>
              </div>
              <Link
                to="/buyer/offers"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                Browse offers
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {featuredOffers.map((offer, index) => (
                <div
                  key={offer.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={getMealImage(offer.food_name, undefined, index)}
                      alt={offer.food_name}
                      className="size-14 shrink-0 rounded-lg object-cover border"
                    />
                    <div>
                      <p className="font-semibold text-foreground">{offer.food_name}</p>
                      <p className="text-xs text-muted-foreground">
                        {offer.restaurant_name} • {formatQuantity(offer.quantity, offer.unit)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-base font-bold text-primary">
                      ${offer.offer_price.toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground line-through">
                      ${offer.original_price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section id="roles" className="scroll-mt-20 border-t bg-surface">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-8 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
            Four roles
          </p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Choose where to start</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Each role has its own dedicated workspace for managing surplus donations, requests,
            discounted offers, and platform oversight.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {ROLE_LIST.map((role) => (
              <Link
                key={role.id}
                to={role.basePath}
                className="group flex flex-col rounded-2xl border bg-card p-6 transition-shadow hover:shadow-ambient focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-secondary-soft text-secondary-soft-foreground">
                  <role.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{role.label}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {role.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 border-t pt-4 text-sm font-semibold text-primary">
                  Open {role.label.split(" ")[0]} area
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-20">
        <div className="flex flex-col gap-6 rounded-3xl bg-secondary px-6 py-10 text-secondary-foreground dark:bg-secondary-soft dark:text-secondary-soft-foreground md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold md:text-3xl">Ready to rescue surplus food?</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-90 md:text-base">
              Publish a donation with AI-assisted field extraction or browse open donations as an NGO.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="shrink-0">
              <Link to="/restaurant/create-donation">
                Create Donation
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="shrink-0 bg-card text-foreground hover:bg-card/90"
            >
              <Link to="/ngo/donations">Find Donations</Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
