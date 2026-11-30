"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CupSizePriceChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  size?: string;
  ml?: number;
  price?: number;
}

/** Cup size price chip: a cup size with its volume and price. */
export const CupSizePriceChip = React.forwardRef<HTMLSpanElement, CupSizePriceChipProps>(function CupSizePriceChip(
  { className, size = "Medium", ml = 240, price = 180, ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-foreground", className)} {...props}>
      <span className="font-semibold">{size}</span>
      <span className="tabular-nums text-muted-foreground">{ml} ml</span>
      <span className="font-semibold tabular-nums">{price.toLocaleString("en-IN")}</span>
    </span>
  );
});
