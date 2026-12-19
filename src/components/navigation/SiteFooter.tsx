import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/common/Logo";
import { ROLE_LIST } from "@/config/roles";

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="max-w-md">
          <Logo />
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Coordinating surplus food between restaurants and NGOs.
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground"
        >
          {ROLE_LIST.map((role) => (
            <Link key={role.id} to={role.basePath} className="hover:text-foreground">
              {role.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
