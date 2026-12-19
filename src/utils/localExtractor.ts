import { FOOD_CATEGORIES, type ExtractionSuggestion } from "@/types/prd";

/**
 * Local demo parser implementing PRD Section 8 guardrails when no Gemini/AI
 * backend endpoint is connected:
 * - Extracts ONLY information explicitly present in the text.
 * - NEVER invents quantity, date/time, storage condition, location, or deadline.
 * - Always flags missing_fields and uncertain_fields for human review.
 */
export function extractDonationFromText(input: string): ExtractionSuggestion {
  const text = input.trim();
  const lower = text.toLowerCase();

  let food_name: string | null = null;
  let food_category: string | null = null;
  let quantity: number | null = null;
  let unit: string | null = null;
  let prepared_at: string | null = null;
  let storage_condition: string | null = null;
  let location: string | null = null;
  let pickup_deadline: string | null = null;
  const uncertain_fields: string[] = [];

  // Quantity + unit extraction (e.g., "30 biryani boxes", "12 litres", "6 trays")
  const qtyMatch = text.match(
    /\b(\d+(?:\.\d+)?)\s+(boxes?|portions?|meals?|trays?|pieces?|pcs?|litres?|liters?|l|kg|kilograms?|loaves?|loaf|bags?|packs?|bowls?|containers?)\b/i,
  );
  if (qtyMatch && qtyMatch[1] && qtyMatch[2]) {
    quantity = Number(qtyMatch[1]);
    unit = qtyMatch[2].toLowerCase().replace(/s$/, "");
    if (unit === "l") unit = "litre";
    if (unit === "pc") unit = "piece";
    if (unit === "kilogram") unit = "kg";
    if (unit === "loave") unit = "loaf";
  } else {
    const qtyFoodMatch = text.match(/\b(\d+(?:\.\d+)?)\s+([a-z]+(?:\s+[a-z]+)?)\s+(boxes?|portions?|trays?|pieces?|bags?|packs?|bowls?|meals?)\b/i);
    if (qtyFoodMatch && qtyFoodMatch[1] && qtyFoodMatch[2] && qtyFoodMatch[3]) {
      quantity = Number(qtyFoodMatch[1]);
      food_name = `${qtyFoodMatch[2]} ${qtyFoodMatch[3]}`.trim();
      unit = qtyFoodMatch[3].toLowerCase().replace(/s$/, "");
      uncertain_fields.push("food_name");
    }
  }

  // Known food name heuristics if not already matched
  if (!food_name) {
    const afterQty = text.match(
      /\b\d+(?:\.\d+)?\s+(?:[a-z]+\s+){0,2}(biryani|rice|soup|bread|flatbreads?|sandwiches?|curry|pasta|salad|fruit|vegetables?|meals?|trays?|boxes?|rolls?|cakes?|pastries?)(?:\s+boxes?|\s+trays?|\s+packs?)?\b/i,
    );
    if (afterQty) {
      const cleaned = afterQty[0].replace(/^\d+(?:\.\d+)?\s+/, "").trim();
      food_name = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    }
  }

  // Category inference (marked uncertain since it's heuristic)
  if (/(biryani|curry|soup|rice|pasta|cooked|meal|stew|grilled|roasted)/i.test(lower)) {
    food_category = "Cooked meal";
    uncertain_fields.push("food_category");
  } else if (/(bread|flatbread|loaf|sourdough|pastry|pastries|bakery|cake|muffin|bun)/i.test(lower)) {
    food_category = "Bakery";
    uncertain_fields.push("food_category");
  } else if (/(fruit|apple|banana|vegetable|salad|greens|produce|tomato)/i.test(lower)) {
    food_category = "Produce";
    uncertain_fields.push("food_category");
  } else if (/(milk|yogurt|cheese|dairy|butter)/i.test(lower)) {
    food_category = "Dairy";
    uncertain_fields.push("food_category");
  } else if (/(juice|drink|water|tea|coffee|beverage)/i.test(lower)) {
    food_category = "Beverages";
    uncertain_fields.push("food_category");
  } else if (/(packaged|sealed|canned|biscuit|snack)/i.test(lower)) {
    food_category = "Packaged";
    uncertain_fields.push("food_category");
  }

  // Ensure category is valid from enum
  if (food_category && !FOOD_CATEGORIES.includes(food_category as (typeof FOOD_CATEGORIES)[number])) {
    food_category = null;
  }

  // Storage condition — only if explicitly mentioned
  const storageMatch = text.match(
    /(hot[- ]held[^.,;]*|refrigerat\w*[^.,;]*|chilled[^.,;]*|room temp\w*[^.,;]*|frozen[^.,;]*|keep\s+cold[^.,;]*|insulated\s+crates?[^.,;]*|dry\s+storage[^.,;]*)/i,
  );
  if (storageMatch && storageMatch[1]) {
    storage_condition = storageMatch[1].trim();
  }

  // Location — only if explicitly mentioned via "at ..." or "from ..."
  const locMatch = text.match(/(?:location|pickup\s+at|located\s+at|at)\s*:?\s*([A-Z][A-Za-z0-9\s,-]{3,40})/);
  if (locMatch && locMatch[1]) {
    location = locMatch[1].trim().replace(/[.,;]+$/, "");
    uncertain_fields.push("location");
  }

  // Time strings — do NOT invent dates; flag as uncertain if only time-of-day is present
  const deadlineMatch = text.match(/(?:before|by|deadline|pickup\s+by)\s*:?\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm|utc)?)/i);
  if (deadlineMatch) {
    pickup_deadline = null; // Needs explicit ISO date-time from human reviewer
    uncertain_fields.push("pickup_deadline");
  }

  const prepMatch = text.match(/(?:prepared|cooked|made|baked)\s+(?:at|around)?\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm)?|this\s+(?:morning|afternoon|evening)|today)/i);
  if (prepMatch) {
    prepared_at = null; // Needs explicit ISO date-time from human reviewer
    uncertain_fields.push("prepared_at");
  }

  const candidate = {
    food_name,
    food_category,
    quantity,
    unit,
    description: text || null,
    prepared_at,
    storage_condition,
    location,
    pickup_deadline,
  };

  const missing_fields = (Object.keys(candidate) as Array<keyof typeof candidate>).filter(
    (key) => candidate[key] === null || candidate[key] === "",
  );

  return {
    ...candidate,
    missing_fields,
    uncertain_fields: Array.from(new Set(uncertain_fields)),
    source: "local_demo_parser",
  };
}
