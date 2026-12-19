import { Link } from "@tanstack/react-router";

import type { RoleConfig } from "@/config/roles";
import { cn } from "@/lib/utils";

/** Sidebar navigation for a role area (desktop). */
export function SidebarNav({ role }: { role: RoleConfig }) {
  return (
    <nav aria-label={`${role.label} navigation`} className="space-y-1">
      {role.nav.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          activeOptions={{ exact: item.to === role.basePath }}
          className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          activeProps={{
            className: "bg-primary-soft text-primary-soft-foreground hover:bg-primary-soft",
            "aria-current": "page",
          }}
        >
          <item.icon className="size-5 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate">{item.label}</span>
          {item.priority === "P1" && role.priority === "P0" ? (
            <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
              P1
            </span>
          ) : null}
        </Link>
      ))}
    </nav>
  );
}

/** Bottom tab bar for a role area (phones and tablets). */
export function MobileTabBar({ role }: { role: RoleConfig }) {
  return (
    <nav
      aria-label={`${role.label} navigation`}
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 backdrop-blur-md lg:hidden"
    >
      <div
        className="mx-auto grid max-w-2xl"
        style={{ gridTemplateColumns: `repeat(${role.nav.length}, minmax(0, 1fr))` }}
      >
        {role.nav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.to === role.basePath }}
            className={cn(
              "flex min-w-0 flex-col items-center gap-1 px-1 py-2.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-foreground",
            )}
            activeProps={{ className: "text-primary", "aria-current": "page" }}
          >
            <item.icon className="size-5" aria-hidden="true" />
            <span className="max-w-full truncate">{item.shortLabel}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
