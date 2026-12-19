import { FlaskConical } from "lucide-react";

import { StatusBadge } from "./StatusBadge";

/** Must accompany anything rendered from src/data/demoData.ts. */
export function DemoBadge({
  label = "Demo data",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <StatusBadge tone="saffron" icon={<FlaskConical />} {...(className ? { className } : {})}>
      {label}
    </StatusBadge>
  );
}
