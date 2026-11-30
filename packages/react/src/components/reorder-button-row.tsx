"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ReorderButtonRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** Summary such as "3 items, $84.00". */
  summary: string;
  /** Items that can no longer be reordered. */
  unavailableCount?: number;
  onReorder: () => void;
  loading?: boolean;
  /** Optional secondary action to pick items. */
  onChooseItems?: () => void;
}

/** Reorder the same items with one button, with a note when some are unavailable. */
export const ReorderButtonRow = React.forwardRef<HTMLDivElement, ReorderButtonRowProps>(({ summary, unavailableCount = 0, onReorder, loading, onChooseItems, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-md flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="grid min-w-0"><span className="text-sm font-semibold text-foreground">{label ?? "Order again"}</span><span className="text-xs text-muted-foreground">{summary}</span>{unavailableCount > 0 && <span role="status" className="text-xs text-warning">{unavailableCount} {unavailableCount === 1 ? "item is" : "items are"} no longer available</span>}</div>
    <div className="flex gap-2">
      {onChooseItems && <button type="button" onClick={onChooseItems} className="h-9 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Choose items</button>}
      <button type="button" disabled={loading} aria-busy={loading || undefined} onClick={onReorder} className="h-9 appearance-none rounded-lg border-0 bg-primary px-4 text-xs font-semibold text-primary-foreground active:scale-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{loading ? "Adding" : "Reorder"}</button>
    </div>
  </div>
));
ReorderButtonRow.displayName = "ReorderButtonRow";
