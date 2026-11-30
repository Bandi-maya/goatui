"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BundleBalanceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bundle name, for example Monthly 30 items. */
  bundle: string;
  /** Items used. */
  used: number;
  /** Items in the bundle. */
  total: number;
  /** Renewal text, for example Renews 1 Oct. */
  renews?: string;
  /** Items left at or under which it warns. */
  lowAt?: number;
}

/** A subscription bundle balance row. Bundle name, items used over total with a bar, a state in words (18 items left, Only 3 items left, None left) with a frame from the success, warning and destructive tokens, and the renewal text. Counts come from the parent. */
const BundleBalanceRow = React.forwardRef<HTMLDivElement, BundleBalanceRowProps>(({ bundle, used, total, renews, lowAt = 5, className, ...props }, ref) => {
  const u = Math.max(0, Math.min(total, used)), left = total - u, pct = total > 0 ? (u / total) * 100 : 0;
  const none = left === 0, low = !none && left <= lowAt;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", none ? "border-destructive" : low ? "border-warning" : "border-success", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{bundle}</p><p className="text-sm font-semibold text-foreground">{u} of {total}</p></div>
      <div aria-hidden className="mt-1.5 h-2 w-full overflow-hidden rounded-md bg-muted"><div className="h-full bg-foreground" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{none ? "None left" : low ? `Only ${left} ${left === 1 ? "item" : "items"} left` : `${left} items left`}</p>
      {renews && <p className="text-xs text-muted-foreground">{renews}</p>}
    </div>
  );
});
BundleBalanceRow.displayName = "BundleBalanceRow";

export { BundleBalanceRow };
