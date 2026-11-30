"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingTablesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tables to set by kind. */
  kinds: HallbookingKind[];
}

export interface HallbookingKind {
  id: string;
  /** Kind as written. */
  label: string;
  /** Tables of the kind. */
  count: number;
}

/** A tables by kind row. One wide block for each table, grouped by kind with the kind written beside, and a line in words (Trestle 6, Round 2, 8 tables). Counts are props from the desk, nothing is advised. */
const HallbookingTablesRow = React.forwardRef<HTMLDivElement, HallbookingTablesRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{kinds.map((k) => (<li key={k.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="flex flex-wrap gap-1">{Array.from({ length: Math.min(k.count, 12) }, (_, i) => (<span key={i} className="h-3 w-8 rounded-md border-2 border-foreground bg-foreground" />))}</span><span>{k.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${kinds.map((k) => `${k.label} ${k.count}`).join(", ")}, ${total} ${total === 1 ? "table" : "tables"}`}</p>
    </div>
  );
});
HallbookingTablesRow.displayName = "HallbookingTablesRow";

export { HallbookingTablesRow };
