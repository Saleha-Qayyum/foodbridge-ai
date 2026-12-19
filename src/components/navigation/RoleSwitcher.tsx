import { Link } from "@tanstack/react-router";
import { Check, ChevronsUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROLE_LIST } from "@/config/roles";
import { useRole } from "@/hooks/useRole";

/**
 * Demo-only way to move between role areas. It is plain navigation: there is
 * no sign-in yet, so it provides no real authorisation.
 */
export function RoleSwitcher() {
  const current = useRole();
  const CurrentIcon = current?.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="max-w-48 gap-2 px-3" aria-label="Switch demo role">
          {CurrentIcon ? <CurrentIcon aria-hidden="true" /> : null}
          <span className="truncate">{current ? current.label : "Choose a role"}</span>
          <ChevronsUpDown className="text-muted-foreground" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 rounded-xl">
        <DropdownMenuLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Demo role switcher
        </DropdownMenuLabel>
        {ROLE_LIST.map((role) => (
          <DropdownMenuItem key={role.id} asChild className="cursor-pointer rounded-lg py-2">
            <Link to={role.basePath}>
              <role.icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{role.label}</span>
                <span className="block text-xs text-muted-foreground">{role.tagline}</span>
              </span>
              {current?.id === role.id ? <Check className="size-4" aria-hidden="true" /> : null}
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <p className="px-2 py-1.5 text-xs leading-relaxed text-muted-foreground">
          For demo purposes only. Switching roles does not sign you in or grant permissions.
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
