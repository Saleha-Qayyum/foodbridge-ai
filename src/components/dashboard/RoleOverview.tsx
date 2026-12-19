import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, Clock, Package, PlugZap, Sparkles } from "lucide-react";

import { DemoBadge } from "@/components/common/DemoBadge";
import { EmptyState } from "@/components/common/FeedbackStates";
import { PageHeader } from "@/components/common/PageHeader";
import { PriorityBadge } from "@/components/common/PriorityBadge";
import { StatCard } from "@/components/common/StatCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Card } from "@/components/ui/card";
import { ROLES, type RoleId } from "@/config/roles";
import { DEMO_ROLE_STATS } from "@/data/demoData";
import { isApiConfigured } from "@/services/api";

const toneIcons = { coral: Package, green: CircleCheck, saffron: Clock } as const;

/**
 * Foundation version of a role's dashboard home: headline demo figures, the
 * backend connection status and links to every section in the role's area.
 */
export function RoleOverview({ role: roleId }: { role: RoleId }) {
  const role = ROLES[roleId];
  const stats = DEMO_ROLE_STATS[roleId];
  const sections = role.nav.filter((item) => item.to !== role.basePath);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={role.tagline}
        title={`${role.label} dashboard`}
        description={role.description}
        badges={<PriorityBadge priority={role.priority} />}
      />

      {stats.length > 0 ? (
        <section aria-labelledby="overview-heading" className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="overview-heading" className="text-xl font-semibold">
              Overview
            </h2>
            <DemoBadge />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} icon={toneIcons[stat.tone]} />
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          icon={Sparkles}
          title="Planned for a later phase"
          description="Discounted offers for buyers come after free donations work end to end. This area's structure and navigation are in place; there is no ordering or payment here."
        />
      )}

      <Card className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 p-5">
        <span className="flex size-10 items-center justify-center rounded-xl bg-saffron-soft text-saffron-soft-foreground">
          <PlugZap className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold">Backend connection</h2>
            {isApiConfigured ? (
              <StatusBadge tone="green">Address set</StatusBadge>
            ) : (
              <StatusBadge tone="neutral">Not connected</StatusBadge>
            )}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {isApiConfigured
              ? "A backend address is set, but no screens read from it yet. Everything shown here is still fictional demo data."
              : "No backend address is set, so nothing is saved or sent anywhere. Everything shown here is fictional demo data."}
          </p>
        </div>
      </Card>

      <section aria-labelledby="sections-heading" className="space-y-4">
        <h2 id="sections-heading" className="text-xl font-semibold">
          In this area
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border bg-card p-5 transition-shadow hover:shadow-ambient focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-display font-semibold text-foreground">{item.label}</span>
                  {item.priority === "P1" ? <PriorityBadge priority="P1" /> : null}
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {item.description}
                </span>
              </span>
              <ArrowRight
                className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
