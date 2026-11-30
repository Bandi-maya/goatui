"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RowCounterTileProps extends Base {
  /** Current row, from 0. */
  row: number;
  /** Total rows in the section, when known. */
  totalRows?: number;
  onRowChange: (row: number) => void;
}

/** Row counter. Plus adds a row, minus undoes one. */
export const RowCounterTile = React.forwardRef<HTMLDivElement, RowCounterTileProps>(({ row, totalRows, onRowChange, className, label, ...props }, ref) => {
  const r = Math.max(0, row);
  return (
    <div ref={ref} className={cn("box-border w-full max-w-xs rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Row counter"}</p>
      <div className="mt-1 flex items-center gap-3">
        <button type="button" disabled={r <= 0} onClick={() => onRowChange(r - 1)} aria-label="Undo row" className="grid h-10 w-10 shrink-0 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-base font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u2212"}</button>
        <p className="m-0 min-w-0 flex-1 text-center text-2xl font-bold tabular-nums text-foreground" aria-live="polite">{totalRows ? `Row ${r} of ${totalRows}` : `Row ${r}`}</p>
        <button type="button" disabled={totalRows !== undefined && r >= totalRows} onClick={() => onRowChange(r + 1)} aria-label="Add row" className="grid h-10 w-10 shrink-0 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-base font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">+</button>
      </div>
    </div>
  );
});
RowCounterTile.displayName = "RowCounterTile";
