"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkClassRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Class levels and skater counts. */
  levels: IcerinkLevel[];
}

export interface IcerinkLevel {
  id: string;
  /** Level as written. */
  label: string;
  /** Skaters in the level. */
  count: number;
}

/** A learn to skate class row. A chip for each level with its skater count, and a line in words (Class 18 skaters, Level 1 8, Level 2 6, Level 3 4). Counts are props from the desk, nothing is advised. */
const IcerinkClassRow = React.forwardRef<HTMLDivElement, IcerinkClassRowProps>(({ levels, className, ...props }, ref) => {
  const total = levels.reduce((a, l) => a + l.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{levels.map((l) => (<li key={l.id} className="inline-flex items-center gap-1.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold text-foreground"><span>{l.label}</span><span className="rounded-md bg-foreground px-1.5 tabular-nums text-card">{l.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Class ${total} skaters, ${levels.map((l) => `${l.label} ${l.count}`).join(", ")}`}</p>
    </div>
  );
});
IcerinkClassRow.displayName = "IcerinkClassRow";

export { IcerinkClassRow };
