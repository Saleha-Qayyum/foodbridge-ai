import { useEffect } from "react";
import { Outlet, useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";

import { Logo } from "@/components/common/Logo";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { MobileTabBar, SidebarNav } from "@/components/navigation/RoleNav";
import { Button } from "@/components/ui/button";
import { ROLES, type RoleId } from "@/config/roles";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { RoleProvider } from "@/context/RoleContext";

/**
 * Shell shared by all four role areas: top bar with the signed-in role badge
 * and logout action, a sidebar on desktop and a bottom tab bar on mobile.
 * Enforces frontend role isolation: a signed-in user can only access their
 * own role's dashboard routes.
 */
export function DashboardLayout({ role: roleId }: { role: RoleId }) {
  const role = ROLES[roleId];
  const navigate = useNavigate();
  const { session, sessionReady, logoutSession } = useFoodBridge();

  useEffect(() => {
    if (!sessionReady) return;
    if (!session) {
      navigate({ to: "/login", replace: true });
      return;
    }
    if (session.role !== roleId) {
      navigate({ to: ROLES[session.role].basePath, replace: true });
    }
  }, [sessionReady, session, roleId, navigate]);

  if (!sessionReady || !session || session.role !== roleId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Checking access…
      </div>
    );
  }

  function handleLogout() {
    logoutSession();
    navigate({ to: "/login", replace: true });
  }

  return (
    <RoleProvider role={roleId}>
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Logo compact />
              <StatusBadge tone="green" className="hidden sm:inline-flex">
                {role.label}
              </StatusBadge>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden text-xs font-medium text-muted-foreground md:inline">
                {session.email}
              </span>
              <ThemeToggle />
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="size-4" aria-hidden="true" />
                <span>Log out</span>
              </Button>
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
                <p className="truncate text-xs text-muted-foreground">{session.organization}</p>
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
