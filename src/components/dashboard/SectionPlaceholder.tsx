import { Link } from "@tanstack/react-router";
import { ArrowLeft, Hammer } from "lucide-react";

import { EmptyState } from "@/components/common/FeedbackStates";
import { PageHeader } from "@/components/common/PageHeader";
import { PriorityBadge } from "@/components/common/PriorityBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ROLES, type AppPath, type RoleId } from "@/config/roles";

/**
 * Stand-in for a section whose route and navigation exist but whose feature
 * is built in a later step. Replace the route's component when the feature lands.
 */
export function SectionPlaceholder({
  role: roleId,
  path,
  planned,
}: {
  role: RoleId;
  path: AppPath;
  planned: string[];
}) {
  const role = ROLES[roleId];
  const item = role.nav.find((entry) => entry.to === path);
  const title = item?.label ?? role.label;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={role.label}
        title={title}
        {...(item ? { description: item.description } : {})}
        badges={<PriorityBadge priority={item?.priority ?? role.priority} />}
      />

      <EmptyState
        icon={Hammer}
        title={`${title} isn't built yet`}
        description={
          (item?.priority ?? role.priority) === "P1"
            ? "This section is planned for a later phase, after free donations work end to end."
            : "This section's page and navigation are in place. Its features arrive in the next build step."
        }
        action={
          <Button asChild variant="outline">
            <Link to={role.basePath}>
              <ArrowLeft aria-hidden="true" />
              Back to dashboard
            </Link>
          </Button>
        }
      />

      <Card className="p-5 md:p-6">
        <h2 className="text-base font-semibold">Planned for this section</h2>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {planned.map((line) => (
            <li key={line} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <span className="mt-2 size-1.5 rounded-full bg-secondary" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
