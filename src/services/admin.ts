import { apiClient } from "@/services/api";
import type { AdminSummary } from "@/types/prd";

/**
 * Admin API endpoints — strictly matching PRD Section 11.
 */

/** GET /admin/summary — Basic admin metrics */
export async function getAdminSummary(): Promise<AdminSummary> {
  const { data } = await apiClient.get<AdminSummary>("/admin/summary");
  return data;
}
