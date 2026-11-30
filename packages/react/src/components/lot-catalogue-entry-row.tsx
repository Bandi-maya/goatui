"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LotCatalogueEntryRowProps extends Base {
  /** Lot number, for example "112". */
  lotNumber: string;
  /** Lot title. */
  lot: string;
  /** Estimate text, for example "$400 to $600". */
  estimate?: string;
}

/** Lot catalogue entry row. Shows the lot number, title and estimate. */
export const LotCatalogueEntryRow = React.forwardRef<HTMLDivElement, LotCatalogueEntryRowProps>(({ lotNumber, lot, estimate, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted tabular-nums">Lot {lotNumber}</span>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? lot}</p>
        {estimate && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">Estimate {estimate}</p>}
      </div>
    </div>
  );
});
LotCatalogueEntryRow.displayName = "LotCatalogueEntryRow";
