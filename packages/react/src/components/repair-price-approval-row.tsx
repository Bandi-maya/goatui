"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RepairPriceApprovalRowProps extends Base {
  /** Quote total text. */
  total: string;
  approved: boolean;
  onApprove?: () => void;
}

/** Repair price approval row. An Approve button, or Approved once agreed. */
export const RepairPriceApprovalRow = React.forwardRef<HTMLDivElement, RepairPriceApprovalRowProps>(({ total, approved, onApprove, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Repair quote"}</p>
        <p className="m-0 text-base font-bold tabular-nums text-foreground">{total}</p>
      </div>
      {approved ? <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-success/15">Approved</span> : <button type="button" onClick={onApprove} aria-label={`Approve quote of ${total}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Approve</button>}
    </div>
  );
});
RepairPriceApprovalRow.displayName = "RepairPriceApprovalRow";
