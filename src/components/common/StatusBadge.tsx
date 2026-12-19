import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type BadgeTone = "coral" | "green" | "saffron" | "neutral" | "danger";

const toneClasses: Record<BadgeTone, string> = {
  coral: "bg-primary-soft text-primary-soft-foreground",
  green: "bg-secondary-soft text-secondary-soft-foreground",
  saffron: "bg-saffron-soft text-saffron-soft-foreground",
  neutral: "bg-muted text-muted-foreground",
  danger: "bg-destructive/15 text-destructive",
};

/** Pill badge for statuses, categories and priority tags. */
export function StatusBadge({
  tone = "neutral",
  icon,
  children,
  className,
}: {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide [&_svg]:size-3.5",
        toneClasses[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
