import { Outlet } from "@tanstack/react-router";

import { DemoBadge } from "@/components/common/DemoBadge";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { MobileTabBar, SidebarNav } from "@/components/navigation/RoleNav";
import { RoleSwitcher } from "@/components/navigation/RoleSwitcher";
import { ROLES, type RoleId } from "@/config/roles";
import { RoleProvider } from "@/context/RoleContext";

/**
 * Shell shared by all four role areas: top bar with the demo role switcher,
 * a sidebar on desktop and a bottom tab bar on phones and tablets.
 * Each role's layout route (src/routes/<role>.tsx) renders this with its id.
 */
export function DashboardLayout({ role: roleId }: { role: RoleId }) {
  const role = ROLES[roleId];

  return (
    <RoleProvider role={roleId}>
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Logo compact />
              <DemoBadge label="Demo mode" className="hidden sm:inline-flex" />
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <RoleSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-[1280px]">
          <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r px-4 py-6 lg:block">
            <div className="mb-4 flex items-center gap-3 px-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary-soft-foreground">
                <role.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{role.label}</p>
                <p className="truncate text-xs text-muted-foreground">{role.tagline}</p>
              </div>
            </div>
            <SidebarNav role={role} />
          </aside>

          <main className="min-w-0 flex-1 px-4 pb-28 pt-6 md:px-8 md:pt-8 lg:pb-12">
            <Outlet />
          </main>
        </div>

        <MobileTabBar role={role} />
      </div>
    </RoleProvider>
  );
}
