import { useContext } from "react";

import { RoleContext } from "@/context/RoleContext";

/** The role area currently open, or null on public pages. */
export function useRole() {
  return useContext(RoleContext);
}
