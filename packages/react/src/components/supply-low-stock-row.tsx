"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SupplyLowStockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAdd" | "title"> {
  title?: string;
  left?: string;
  usedIn?: string;
  onAddToCart?: () => void;
}

/** Supply low stock nudge row: remaining amount, projects affected, restock. */
export const SupplyLowStockRow = React.forwardRef<HTMLDivElement, SupplyLowStockRowProps>(function SupplyLowStockRow(
  { className, title = "Cotton yarn, 4-ply (cream)", left = "half a skein left", usedIn = "Tote bag, baby blanket", onAddToCart, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-warning/40 bg-warning/5 px-3 py-2", className)} {...props}>
      <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-warning" aria-hidden="true"><path d="M12 2L1 21h22L12 2zm0 6l7 12H5l7-12zm-1 4v4h2v-4h-2zm0 5v2h2v-2h-2z" /></svg>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{title}</p>
        <p className="break-words text-xs text-muted-foreground">{left} &middot; used in {usedIn}</p>
      </div>
      <button type="button" onClick={onAddToCart} className={cn("shrink-0 rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary hover:bg-muted", FOCUS_RING)}>
        Restock
      </button>
    </div>
  );
});
