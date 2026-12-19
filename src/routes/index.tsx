import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ClipboardCheck, HandHeart, MessageSquareText, Sparkles } from "lucide-react";

import heroImage from "@/assets/foodbridge-hero.jpg.asset.json";
import { PriorityBadge } from "@/components/common/PriorityBadge";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { ROLE_LIST } from "@/config/roles";
import { PublicLayout } from "@/layouts/PublicLayout";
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
    title: "Describe the surplus",
    text: "A restaurant describes what is left over in plain language: what it is, how much, and when it must be collected.",
  },
  {
    icon: ClipboardCheck,
    title: "Review the listing",
    text: "AI assistance turns the description into a structured listing. The restaurant checks every field and confirms before it is published.",
  },
  {
    icon: HandHeart,
    title: "An NGO collects",
    text: "Suitable NGOs are matched by clear, rule-based logic. One requests the donation and collects it before the deadline.",
  },
];

function LandingPage() {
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
            FoodBridge AI connects restaurants that have surplus food with NGOs that can collect it
            in time. Free donations come first.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/restaurant">
                I'm a restaurant
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/ngo">I'm an NGO</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Preview build: role areas open without sign-in and show fictional demo data.
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl border shadow-ambient">
          <img
            src={heroImage.url}
            alt="A chef hands a crate of packed surplus meals to a volunteer across a kitchen counter"
            width={1472}
            height={1104}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 border-y bg-surface">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-8 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            How it works
          </p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">From surplus to handover</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            The donation journey the platform is being built around.
          </p>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border bg-card p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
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

      <section id="roles" className="scroll-mt-20">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-8 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
            Four roles
          </p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Choose where to start</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Each role has its own area and navigation. Donations between restaurants and NGOs are
            the first priority; discounted offers for buyers follow later.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {ROLE_LIST.map((role) => (
              <Link
                key={role.id}
                to={role.basePath}
                className="group flex flex-col rounded-2xl border bg-card p-6 transition-shadow hover:shadow-ambient focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-secondary-soft text-secondary-soft-foreground">
                    <role.icon className="size-6" aria-hidden="true" />
                  </span>
                  <PriorityBadge priority={role.priority} />
                </div>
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

      <section className="mx-auto max-w-[1280px] px-4 pb-16 md:px-8 md:pb-24">
        <div className="flex flex-col gap-6 rounded-3xl bg-secondary px-6 py-10 text-secondary-foreground dark:bg-secondary-soft dark:text-secondary-soft-foreground md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold md:text-3xl">Have surplus food tonight?</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-90 md:text-base">
              Open the restaurant area to see where donations will be created and tracked.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link to="/restaurant">
              Open restaurant area
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
