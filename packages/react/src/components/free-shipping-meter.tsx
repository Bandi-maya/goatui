"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FreeShippingMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current basket value. */
  subtotal: number;
  /** Basket value that unlocks free shipping. */
  threshold: number;
  currency?: string;
}

/** A bar toward free shipping. The sentence names the exact amount left, and once reached the bar is full with a tick and the words Free shipping unlocked. */
const FreeShippingMeter = React.forwardRef<HTMLDivElement, FreeShippingMeterProps>(({ subtotal, threshold, currency = "$", className, ...props }, ref) => {
  const done = subtotal >= threshold, share = Math.min(Math.max(subtotal / threshold, 0), 1), left = Math.max(threshold - subtotal, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <p role="status" className="flex items-center gap-2 text-sm text-foreground">
        {done && <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M4 10.5l4 4 8-9" /></svg>}
        {done ? "Free shipping unlocked" : <span>Add <b className="tabular-nums">{currency}{left.toFixed(2)}</b> more for free shipping</span>}
      </p>
      <div role="progressbar" aria-label="Progress to free shipping" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(share * 100)} className="mt-2 h-2 overflow-hidden rounded-md bg-muted">
        <div className="h-full rounded-md bg-primary transition-[width] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none" style={{ width: `${share * 100}%` }} />
      </div>
      <p className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>{currency}{subtotal.toFixed(2)}</span><span>{currency}{threshold.toFixed(2)}</span></p>
    </div>
  );
});
FreeShippingMeter.displayName = "FreeShippingMeter";

export { FreeShippingMeter };
