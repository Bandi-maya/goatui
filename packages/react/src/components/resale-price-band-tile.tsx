"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ResalePriceBandTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Low and high of the typical range. */
  low: number;
  high: number;
  /** Seller's price. */
  price?: number;
  faceValue?: number;
  /** Highest price allowed. */
  cap?: number;
  currency?: string;
  locale?: string;
}

/** Resale price against the typical band. The position is also said in words. */
export const ResalePriceBandTile = React.forwardRef<HTMLDivElement, ResalePriceBandTileProps>(({ low, high, price, faceValue, cap, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const m = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  const max = Math.max(high, price ?? 0, cap ?? 0) * 1.15 || 1;
  const pos = (n: number) => `${Math.min(100, Math.max(0, (n / max) * 100))}%`;
  const over = price !== undefined && cap !== undefined && price > cap;
  const where = price === undefined ? "" : price < low ? "Below the usual range" : price > high ? "Above the usual range" : "In the usual range";
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-xs gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <span className="text-xs text-muted-foreground">{label ?? "Resale price"}</span>
      <span className="text-sm font-semibold tabular-nums text-foreground">Usually {m(low)} to {m(high)}</span>
      <div aria-hidden className="relative h-2 rounded-full bg-muted"><div className="absolute h-full rounded-full bg-primary/40" style={{ left: pos(low), width: `calc(${pos(high)} - ${pos(low)})` }} />{price !== undefined && <div className={cn("absolute -top-1 h-4 w-1.5 rounded-full", over ? "bg-destructive" : "bg-foreground")} style={{ left: pos(price) }} />}</div>
      {price !== undefined && <p role="status" className={cn("m-0 text-xs tabular-nums", over ? "font-semibold text-destructive" : "text-muted-foreground")}><strong className="text-foreground">{m(price)}</strong> · {over ? `Over the ${m(cap as number)} cap` : where}{faceValue !== undefined && ` · Face value ${m(faceValue)}`}</p>}
    </div>
  );
});
ResalePriceBandTile.displayName = "ResalePriceBandTile";
