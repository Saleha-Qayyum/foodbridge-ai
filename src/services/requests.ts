import { apiClient } from "@/services/api";
import type { DonationRequest, DonationRequestStatus } from "@/types/prd";

/**
 * Donation Request API endpoints — strictly matching PRD Section 11.
 */

export interface CreateDonationRequestPayload {
  donation_id: string;
  ngo_id: string;
  requested_quantity: number;
  note?: string;
}

/** POST /donation-requests — Submit NGO request */
export async function createDonationRequest(
  payload: CreateDonationRequestPayload,
): Promise<DonationRequest> {
  const { data } = await apiClient.post<DonationRequest>("/donation-requests", payload);
  return data;
}

/** PATCH /donation-requests/{request_id}/status — Update request status */
export async function updateDonationRequestStatus(
  requestId: string,
  status: DonationRequestStatus,
): Promise<DonationRequest> {
  const { data } = await apiClient.patch<DonationRequest>(
    `/donation-requests/${requestId}/status`,
    { status },
  );
  return data;
}
