"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinLoadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weight in the drum in kilograms. */
  kg: number;
  /** Capacity in kilograms, as the machine states it. */
  capacity: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A drum load row. A bar for the weight against the capacity, with a tick at the capacity mark, and the state in words (5.5 of 8 kg, or Over the 8 kg capacity). The frame turns to the destructive token when over. Weight and capacity are props, nothing is weighed. */
const SpinLoadRow = React.forwardRef<HTMLDivElement, SpinLoadRowProps>(({ kg, capacity, className, ...props }, ref) => {
  const over = kg > capacity;
  const pct = capacity > 0 ? Math.min(100, Math.round((kg / capacity) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "destructive" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Drum load" aria-valuemin={0} aria-valuemax={capacity} aria-valuenow={Math.min(kg, capacity)} className="h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{over ? `${kg} kg, over the ${capacity} kg capacity` : `${kg} of ${capacity} kg`}</p>
    </div>
  );
});
SpinLoadRow.displayName = "SpinLoadRow";

export { SpinLoadRow };
