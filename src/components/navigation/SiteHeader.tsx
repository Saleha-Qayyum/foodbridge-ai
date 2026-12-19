import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { Button } from "@/components/ui/button";

/** Header for public pages (landing, design system). */
export function SiteHeader() {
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
            to="/design-system"
            className="text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "text-primary" }}
          >
            Design system
          </Link>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Button asChild>
            <Link to="/" hash="roles">
              Open demo
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
