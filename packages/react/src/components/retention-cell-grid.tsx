"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface RetentionCellGridProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  /** Column headers, for example ["W0", "W1", "W2"]. */
  periods: string[];
  rows: { id: string; label: string; size: number; /** Retention percent per period. Use null for not yet reached. */ values: (number | null)[] }[];
  /** Selected cell as "rowId:periodIndex". */
  selected?: string | null;
  onSelectCell?: (rowId: string, periodIndex: number, value: number) => void;
}

const shade = (v: number) => (v >= 60 ? "bg-primary text-primary-foreground" : v >= 40 ? "bg-primary/70 text-primary-foreground" : v >= 20 ? "bg-primary/35 text-foreground" : "bg-primary/15 text-foreground");

/** Retention table. Each reached cell is shaded by percent and can be selected. */
export const RetentionCellGrid = React.forwardRef<HTMLDivElement, RetentionCellGridProps>(({ periods, rows, selected, onSelectCell, className, label, ...props }, ref) => (
  <div ref={ref} role="table" aria-label={label ?? "Retention"} className={cn("box-border grid w-full gap-1 overflow-x-auto text-xs", className)} {...props}>
    <div role="row" className="grid gap-1" style={{ gridTemplateColumns: `minmax(88px,1.2fr) repeat(${periods.length}, minmax(40px,1fr))` }}>
      <span role="columnheader" className="text-muted-foreground">Cohort</span>
      {periods.map((p) => <span key={p} role="columnheader" className="text-center text-muted-foreground">{p}</span>)}
    </div>
    {rows.map((r) => (
      <div key={r.id} role="row" className="grid gap-1" style={{ gridTemplateColumns: `minmax(88px,1.2fr) repeat(${periods.length}, minmax(40px,1fr))` }}>
        <span role="rowheader" className="grid"><span className="font-medium text-foreground">{r.label}</span><span className="text-[11px] tabular-nums text-muted-foreground">{r.size.toLocaleString("en-US")} users</span></span>
        {periods.map((p, i) => {
          const v = r.values[i];
          if (v === null || v === undefined) return <span key={p} role="cell" aria-label={`${r.label}, ${p}: not reached`} className="h-8 rounded-md bg-muted/50" />;
          const on = selected === `${r.id}:${i}`;
          return <span key={p} role="cell" className="grid"><button type="button" aria-label={`${r.label}, ${p}: ${v}%`} aria-pressed={on} onClick={() => onSelectCell?.(r.id, i, v)} className={cn("h-8 appearance-none rounded-md border-0 p-0 text-[11px] font-semibold tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", shade(v), on && "ring-2 ring-foreground")}>{v}%</button></span>;
        })}
      </div>
    ))}
  </div>
));
RetentionCellGrid.displayName = "RetentionCellGrid";
