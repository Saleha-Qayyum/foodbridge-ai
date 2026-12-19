import type { Donation, DonationMatch, NGOProfile } from "@/types/prd";

/**
 * Deterministic NGO matching (PRD Section 9) used for client-side demo mode.
 * Mirrors the exact hard eligibility filters and demo ranking weights:
 * Distance 40% | Capacity fit 25% | Category preference 20% | Availability/deadline fit 15%
 *
 * NOTE: Distances are clearly labelled fictional demo distances.
 */
export function matchNgosForDonation(donation: Donation, ngos: NGOProfile[]): DonationMatch[] {
  return ngos
    .map((ngo): DonationMatch => {
      const demoDistance = ngo.demo_distance_km ?? 4.0;
      const categoryMatch = ngo.accepted_categories.some(
        (cat) => cat.toLowerCase() === donation.food_category.toLowerCase(),
      );
      const hasCapacity = ngo.capacity >= donation.quantity;

      // Hard eligibility checks (PRD Section 9)
      let eligible = true;
      let disqualification_reason: string | undefined;

      if (!ngo.availability) {
        eligible = false;
        disqualification_reason = "Currently unavailable for pickup.";
      } else if (!categoryMatch) {
        eligible = false;
        disqualification_reason = `Does not accept "${donation.food_category}".`;
      } else if (!hasCapacity) {
        eligible = false;
        disqualification_reason = `Capacity (${ngo.capacity}) is below donation quantity (${donation.quantity} ${donation.unit}).`;
      }

      // Weighted scores (only meaningful when eligible)
      const distanceScore = Math.max(0, Math.min(100, Math.round((1 - demoDistance / 10) * 100)));
      const capacityRatio = ngo.capacity > 0 ? donation.quantity / ngo.capacity : 0;
      const capacityScore = Math.max(
        40,
        Math.min(100, Math.round(capacityRatio <= 1 ? 65 + capacityRatio * 35 : 0)),
      );
      const categoryScore = categoryMatch ? 100 : 0;
      const availabilityScore = ngo.availability ? 95 : 0;

      const totalScore = eligible
        ? Math.round(
            distanceScore * 0.4 +
              capacityScore * 0.25 +
              categoryScore * 0.2 +
              availabilityScore * 0.15,
          )
        : 0;

      const reasons: string[] = [];
      if (eligible) {
        reasons.push(`Accepts ${donation.food_category}`);
        reasons.push(`Capacity fits (${ngo.capacity} max vs ${donation.quantity} ${donation.unit})`);
        reasons.push(`~${demoDistance.toFixed(1)} km demo distance`);
      } else if (disqualification_reason) {
        reasons.push(disqualification_reason);
      }

      return {
        ngo_id: ngo.id,
        organization_name: ngo.organization_name,
        location: ngo.location,
        capacity: ngo.capacity,
        accepted_categories: ngo.accepted_categories,
        availability: ngo.availability,
        eligible,
        ...(disqualification_reason ? { disqualification_reason } : {}),
        score: totalScore,
        demo_distance_km: demoDistance,
        is_demo_distance: true,
        reasons,
        breakdown: {
          distance: distanceScore,
          capacity_fit: capacityScore,
          category_preference: categoryScore,
          availability_deadline_fit: availabilityScore,
        },
      };
    })
    .sort((a, b) => {
      if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
      return b.score - a.score;
    });
}
