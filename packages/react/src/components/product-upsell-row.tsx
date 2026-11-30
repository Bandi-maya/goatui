"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ProductUpsellRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onToggle"> {
  product?: string;
  reason?: string;
  price?: number;
  added?: boolean;
  onToggle?: (added: boolean) => void;
}

/** Product upsell row: a suggested product with the reason and an add to bill toggle. */
export const ProductUpsellRow = React.forwardRef<HTMLDivElement, ProductUpsellRowProps>(function ProductUpsellRow(
  { className, product = "Matte clay, 75 g", reason = "Holds the textured crop you chose", price = 450, added = false, onToggle, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{product}</p>
        <p className="break-words text-xs text-muted-foreground">{reason}</p>
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price.toLocaleString("en-IN")}</p>
      <button
        type="button"
        aria-pressed={added}
        onClick={() => onToggle?.(!added)}
        className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", added ? "bg-success/10 text-success" : "bg-primary/10 text-primary", FOCUS_RING)}
      >
        {added ? "Added" : "Add to bill"}
      </button>
    </div>
  );
});
