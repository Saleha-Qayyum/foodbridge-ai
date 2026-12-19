import { createContext, type ReactNode } from "react";

import { ROLES, type RoleConfig, type RoleId } from "@/config/roles";

/**
 * The role whose area is currently open. It comes from the URL (the role
 * layout route), not from sign-in: there is no authentication yet, so this is
 * a demo convenience and grants no real permissions.
 */
export const RoleContext = createContext<RoleConfig | null>(null);

export function RoleProvider({ role, children }: { role: RoleId; children: ReactNode }) {
  return <RoleContext.Provider value={ROLES[role]}>{children}</RoleContext.Provider>;
}
