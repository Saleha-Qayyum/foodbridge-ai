/** Display helpers shared across screens. */

const dateTimeFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

/** "19 Dec, 18:30" from an ISO timestamp; "—" when missing or invalid. Shown in UTC. */
export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "—" : dateTimeFormat.format(date);
}

/** "12 kg", "1 tray", "40 portions". */
export function formatQuantity(quantity: number, unit: string): string {
  const plural = quantity === 1 || unit.length <= 2 || unit.endsWith("s") ? unit : `${unit}s`;
  return `${new Intl.NumberFormat("en-GB").format(quantity)} ${plural}`;
}

/** "available" -> "Available", "pending_pickup" -> "Pending pickup". */
export function formatStatus(status: string): string {
  const text = status.replace(/_/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}
