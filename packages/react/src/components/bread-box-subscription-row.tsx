"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BreadBoxSubscriptionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  /** Plan name, for example Weekly sourdough box. */
  plan: string;
  /** What is in the box. */
  contents: string;
  /** Next box date text, for example Sat 16 Mar. */
  next: string;
  /** Price per box. */
  price: number;
  paused: boolean;
  onPausedChange?: (paused: boolean) => void;
  currency?: string;
}

/** A subscription bread box row. The plan, what is in it, the next box date and price, and a Pause switch. Paused says so in words, drops the date and has a dashed frame. */
const BreadBoxSubscriptionRow = React.forwardRef<HTMLDivElement, BreadBoxSubscriptionRowProps>(({ plan, contents, next, price, paused, onPausedChange, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center justify-between gap-3 rounded-md border-2 bg-card px-3 py-3", paused ? "border-dashed border-border" : "border-border", className)} {...props}>
    <div className="min-w-0">
      <p className="text-sm font-semibold text-foreground">{plan}</p>
      <p className="text-xs text-foreground">{contents}</p>
      <p className="mt-0.5 text-xs font-semibold text-foreground">{paused ? "Paused, no box coming" : `Next box ${next}, ${currency}${price.toFixed(2)}`}</p>
    </div>
    <button type="button" role="switch" aria-checked={paused} aria-label="Pause subscription" onClick={() => onPausedChange?.(!paused)} className="flex shrink-0 items-center gap-2 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span aria-hidden className={cn("relative h-6 w-11 rounded-md border-2 border-foreground", paused && "bg-foreground")}><span className={cn("absolute top-0.5 h-4 w-4 rounded-sm transition-[left] duration-150 ease-out motion-reduce:transition-none", paused ? "left-6 bg-background" : "left-0.5 bg-foreground")} /></span>
      {paused ? "Paused" : "Active"}
    </button>
  </div>
));
BreadBoxSubscriptionRow.displayName = "BreadBoxSubscriptionRow";

export { BreadBoxSubscriptionRow };
