import type { Priority } from "@/config/roles";

import { StatusBadge } from "./StatusBadge";

/** P0 = free donations (built first). P1 = discounted offers (planned later). */
export function PriorityBadge({ priority }: { priority: Priority }) {
  return priority === "P0" ? (
    <StatusBadge tone="green">P0 · Donations</StatusBadge>
  ) : (
    <StatusBadge tone="neutral">P1 · Planned</StatusBadge>
  );
}
