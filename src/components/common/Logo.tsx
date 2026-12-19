import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

/** FoodBridge AI brand mark: a bridge arc with a saffron leaf. Links home. */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="FoodBridge AI home"
      className={cn("inline-flex shrink-0 items-center gap-2 rounded-lg", className)}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary">
        <svg viewBox="0 0 64 64" className="size-7" aria-hidden="true">
          <path
            d="M14 42c0-12 8-20 18-20s18 8 18 20"
            fill="none"
            className="stroke-primary-foreground"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M10 46h44"
            className="stroke-primary-foreground"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M32 22c0-6 4-10 10-10 0 6-4 10-10 10z" className="fill-saffron" />
        </svg>
      </span>
      <span
        className={cn(
          "font-display text-lg font-bold tracking-tight text-foreground",
          compact && "hidden sm:inline",
        )}
      >
        FoodBridge <span className="text-primary">AI</span>
      </span>
    </Link>
  );
}
