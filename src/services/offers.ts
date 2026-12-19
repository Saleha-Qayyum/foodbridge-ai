import { apiClient } from "@/services/api";
import type { DiscountedOffer, OfferOrder, OrderStatus } from "@/types/prd";

/**
 * Discounted Offers & Orders API endpoints (P1) — strictly matching PRD Section 11.
 * Kept strictly separate from the free donation workflow.
 */

export interface CreateOfferPayload {
  restaurant_id: string;
  food_name: string;
  quantity: number;
  unit: string;
  original_price: number;
  offer_price: number;
  currency?: string;
  available_from: string;
  pickup_deadline: string;
  description: string;
}

export interface CreateOfferOrderPayload {
  offer_id: string;
  buyer_id: string;
  quantity: number;
}

/** POST /offers — Create discounted offer (P1) */
export async function createOffer(payload: CreateOfferPayload): Promise<DiscountedOffer> {
  const { data } = await apiClient.post<DiscountedOffer>("/offers", payload);
  return data;
}

/** GET /offers — List active offers (P1) */
export async function listOffers(): Promise<DiscountedOffer[]> {
  const { data } = await apiClient.get<DiscountedOffer[]>("/offers");
  return data;
}

/** POST /offer-orders — Create demo buyer order (P1) */
export async function createOfferOrder(payload: CreateOfferOrderPayload): Promise<OfferOrder> {
  const { data } = await apiClient.post<OfferOrder>("/offer-orders", payload);
  return data;
}

/** PATCH /offer-orders/{order_id}/status — Update order status (P1) */
export async function updateOfferOrderStatus(
  orderId: string,
  status: OrderStatus,
): Promise<OfferOrder> {
  const { data } = await apiClient.patch<OfferOrder>(`/offer-orders/${orderId}/status`, {
    status,
  });
  return data;
}
