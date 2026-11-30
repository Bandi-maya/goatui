"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RefillState = "available" | "used" | "not-eligible";

export interface RefillDiscountChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Discount text, for example 1.00 off. */
  amount: string;
  state: RefillState;
}

const W: Record<RefillState, string> = { available: "Refill available", used: "Refill used today", "not-eligible": "No refill with a paper cup" };

/** A cup refill discount chip. A cup icon, the state in words (Refill available, Refill used today, No refill with a paper cup) and the discount. Available is solid, used is muted with a tick, not eligible is dashed. */
const RefillDiscountChip = React.forwardRef<HTMLSpanElement, RefillDiscountChipProps>(({ amount, state, className, ...props }, ref) => (
  <span ref={ref} role="status" className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-md border-2 px-2.5 text-sm font-semibold", state === "available" ? "border-foreground bg-foreground text-background" : state === "used" ? "border-border bg-muted text-foreground" : "border-dashed border-foreground text-foreground", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={state === "used" ? "M4 10.5l4 4 8-9" : "M4 5h12l-1.5 12h-9zM3 5h14"} /></svg>
    {W[state]}{state === "available" ? `, ${amount}` : ""}
  </span>
));
RefillDiscountChip.displayName = "RefillDiscountChip";

export { RefillDiscountChip };
