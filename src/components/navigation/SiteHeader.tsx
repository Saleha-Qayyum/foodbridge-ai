import { Link, useNavigate } from "@tanstack/react-router";

import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { Button } from "@/components/ui/button";
import { ROLES } from "@/config/roles";
import { useFoodBridge } from "@/context/FoodBridgeContext";

/** Header for public pages. */
export function SiteHeader() {
  const { session, logoutSession } = useFoodBridge();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 md:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium md:flex">
          <Link
            to="/"
            hash="how-it-works"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            How it works
          </Link>
          <Link
            to="/"
            hash="roles"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Roles
          </Link>
          <Link
            to="/ngo/donations"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Donations
          </Link>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          {session ? (
            <>
              <Button asChild variant="ghost" className="hidden sm:inline-flex">
                <Link to={ROLES[session.role].basePath}>My Dashboard</Link>
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  logoutSession();
                  navigate({ to: "/login" });
                }}
              >
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" className="px-2.5 sm:px-4">
                <Link to="/login">Log in</Link>
              </Button>
              <Button asChild className="px-3 sm:px-4">
                <Link to="/register">Register</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
