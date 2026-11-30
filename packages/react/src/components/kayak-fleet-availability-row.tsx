"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KayakFleetAvailabilityRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Boat type, for example Single sea kayak. */
  boat: string;
  /** Boats available for the slot. */
  available: number;
  /** Boats in the fleet of this type. */
  total: number;
  /** Available count at or under which it warns. */
  lowAt?: number;
}

/** A kayak fleet availability row. Boat type, available over total with a bar, and a state in words (5 of 8 available, Only 2 left, None available) with a frame from the success, warning and plain tokens. Counts come from the parent. */
const KayakFleetAvailabilityRow = React.forwardRef<HTMLDivElement, KayakFleetAvailabilityRowProps>(({ boat, available, total, lowAt = 2, className, ...props }, ref) => {
  const a = Math.max(0, Math.min(total, available)), pct = total > 0 ? (a / total) * 100 : 0;
  const none = a === 0, low = !none && a <= lowAt;
  const word = none ? "None available" : low ? `Only ${a} left` : `${a} of ${total} available`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", none ? "border-border" : low ? "border-warning" : "border-success", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{boat}</p><p className="text-sm font-semibold text-foreground">{a} of {total}</p></div>
      <div aria-hidden className="mt-1.5 h-2 w-full overflow-hidden rounded-md bg-muted"><div className={cn("h-full", low ? "bg-warning" : "bg-success")} style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
KayakFleetAvailabilityRow.displayName = "KayakFleetAvailabilityRow";

export { KayakFleetAvailabilityRow };
