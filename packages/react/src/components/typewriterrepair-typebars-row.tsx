"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairTypebarsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Keyboard rows with typebars free and in all. */
  rows: TypewriterrepairBars[];
}

export interface TypewriterrepairBars {
  id: string;
  /** Row as written, such as Top. */
  label: string;
  /** Typebars free. */
  free: number;
  /** Typebars in the row. */
  total: number;
}

/** A typebars row. A line of cells for each keyboard row, solid when the typebar is free and an outline when stuck, and a line in words (Typebars 40 of 44 free). Counts are props from the bench, display only, nothing is advised. */
const TypewriterrepairTypebarsRow = React.forwardRef<HTMLDivElement, TypewriterrepairTypebarsRowProps>(({ rows, className, ...props }, ref) => {
  const free = rows.reduce((a, r) => a + r.free, 0);
  const total = rows.reduce((a, r) => a + r.total, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{rows.map((r) => (<li key={r.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className="w-10 shrink-0">{r.label}</span><span className="flex flex-1 flex-wrap gap-0.5">{Array.from({ length: Math.min(r.total, 16) }, (_, i) => (<span key={i} className={cn("h-4 w-3 rounded-sm border-2 border-foreground", i < r.free ? "bg-foreground" : "bg-card")} />))}</span><span className="shrink-0 tabular-nums">{`${r.free}/${r.total}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{rows.length === 0 ? "Typebars none checked" : `Typebars ${free} of ${total} free`}</p>
    </div>
  );
});
TypewriterrepairTypebarsRow.displayName = "TypewriterrepairTypebarsRow";

export { TypewriterrepairTypebarsRow };
