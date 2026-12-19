import { apiClient } from "@/services/api";
import type { Donation, DonationMatch, DonationStatus } from "@/types/prd";

/**
 * Donation API endpoints — strictly matching PRD Section 11.
 * Base URL comes from VITE_API_BASE_URL in apiClient.
 */

export interface CreateDonationPayload {
  restaurant_id: string;
  food_name: string;
  food_category: string;
  quantity: number;
  unit: string;
  description: string;
  prepared_at: string;
  storage_condition: string;
  location: string;
  pickup_deadline: string;
}

export interface ListDonationsParams {
  status?: DonationStatus;
  food_category?: string;
  restaurant_id?: string;
}

/** POST /donations — Create donation */
export async function createDonation(payload: CreateDonationPayload): Promise<Donation> {
  const { data } = await apiClient.post<Donation>("/donations", payload);
  return data;
}

/** GET /donations — List/filter donations */
export async function listDonations(params?: ListDonationsParams): Promise<Donation[]> {
  const { data } = await apiClient.get<Donation[]>("/donations", { params });
  return data;
}

/** GET /donations/{donation_id} — Get donation detail */
export async function getDonation(donationId: string): Promise<Donation> {
  const { data } = await apiClient.get<Donation>(`/donations/${donationId}`);
  return data;
}

/** GET /donations/{donation_id}/matches — Get eligible NGO matches */
export async function getDonationMatches(donationId: string): Promise<DonationMatch[]> {
  const { data } = await apiClient.get<DonationMatch[]>(`/donations/${donationId}/matches`);
  return data;
}

/** PATCH /donations/{donation_id}/status — Update donation status */
export async function updateDonationStatus(
  donationId: string,
  status: DonationStatus,
): Promise<Donation> {
  const { data } = await apiClient.patch<Donation>(`/donations/${donationId}/status`, { status });
  return data;
}
