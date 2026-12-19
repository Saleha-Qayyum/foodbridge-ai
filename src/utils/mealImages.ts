/**
 * Maps food item names and categories to local photography assets in public/images/.
 * Used across landing page, dashboards, donations, requests, offers, and orders.
 */
const FALLBACK_IMAGES = [
  "/images/meal-biryani.jpg",
  "/images/meal-flatbreads.jpg",
  "/images/meal-soup.jpg",
  "/images/meal-veggies.jpg",
  "/images/meal-sourdough.jpg",
] as const;

export function getMealImage(foodName: string, foodCategory?: string, index = 0): string {
  const lower = `${foodName} ${foodCategory ?? ""}`.toLowerCase();

  if (lower.includes("biryani") || lower.includes("rice") || lower.includes("spice bowl")) {
    return "/images/meal-biryani.jpg";
  }
  if (lower.includes("sourdough") || lower.includes("loaf") || lower.includes("artisan")) {
    return "/images/meal-sourdough.jpg";
  }
  if (lower.includes("flatbread") || lower.includes("bread") || lower.includes("bakery")) {
    return "/images/meal-flatbreads.jpg";
  }
  if (lower.includes("soup") || lower.includes("lentil") || lower.includes("stew")) {
    return "/images/meal-soup.jpg";
  }
  if (
    lower.includes("vegetable") ||
    lower.includes("roasted") ||
    lower.includes("salad") ||
    lower.includes("produce") ||
    lower.includes("tray")
  ) {
    return "/images/meal-veggies.jpg";
  }

  return FALLBACK_IMAGES[Math.abs(index) % FALLBACK_IMAGES.length] ?? "/images/meal-biryani.jpg";
}
