"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PrintOrderTotalRowProps extends Base {
  /** Number of prints. */
  prints: number;
  /** Shipping text, for example "$8.00". */
  shipping?: string;
  /** Total text worked out by the app. */
  total: string;
}

/** Print order total row. The app works out the total. */
export const PrintOrderTotalRow = React.forwardRef<HTMLDivElement, PrintOrderTotalRowProps>(({ prints, shipping, total, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-sm font-semibold text-foreground">{label ?? "Total"}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{prints} {prints === 1 ? "print" : "prints"}{shipping ? ` · shipping ${shipping}` : ""}</p>
      </div>
      <span className="shrink-0 text-lg font-bold tabular-nums text-foreground">{total}</span>
    </div>
  );
});
PrintOrderTotalRow.displayName = "PrintOrderTotalRow";
