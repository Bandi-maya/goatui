"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface FreeShippingProgressProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  subtotal: number;
  /** Subtotal needed for free shipping. */
  threshold: number;
  currency?: string;
  locale?: string;
}

/** Progress bar toward a free shipping threshold with a remaining amount message. */
export const FreeShippingProgress = React.forwardRef<HTMLDivElement, FreeShippingProgressProps>(({ subtotal, threshold, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const done = subtotal >= threshold;
  const pct = threshold > 0 ? Math.round(Math.min(1, Math.max(0, subtotal / threshold)) * 100) : 100;
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-1.5", className)} {...props}>
      <p role="status" className="m-0 text-xs text-foreground">{done ? <strong className="text-success">You get free shipping</strong> : <>Add <strong className="tabular-nums">{money(threshold - subtotal, currency, locale)}</strong> more for free shipping</>}</p>
      <div role="progressbar" aria-label={label ?? "Progress to free shipping"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none", done ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
    </div>
  );
});
FreeShippingProgress.displayName = "FreeShippingProgress";
