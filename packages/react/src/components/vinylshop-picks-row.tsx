"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopPicksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Staff with the picks each has on the wall. */
  staff: VinylshopStaff[];
}

export interface VinylshopStaff {
  id: string;
  /** Person as written. */
  label: string;
  /** Picks on the wall. */
  picks: number;
}

/** A staff picks row. A bar for each person sized by picks on the wall with the count beside it, and a line in words (Picks 14 over 3 staff, most Ana). Counts are props from the counter, display only, nothing is advised. */
const VinylshopPicksRow = React.forwardRef<HTMLDivElement, VinylshopPicksRowProps>(({ staff, className, ...props }, ref) => {
  const top = Math.max(0, ...staff.map((s) => s.picks));
  const total = staff.reduce((a, s) => a + s.picks, 0);
  const most = staff.find((s) => s.picks === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{staff.map((s) => (<li key={s.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-14 shrink-0">{s.label}</span><span className="h-3 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${top === 0 ? 0 : (s.picks / top) * 100}%` }} /></span><span className="shrink-0">{s.picks}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{staff.length === 0 || !most ? "Picks none on the wall" : `Picks ${total} over ${staff.length} staff, most ${most.label}`}</p>
    </div>
  );
});
VinylshopPicksRow.displayName = "VinylshopPicksRow";

export { VinylshopPicksRow };
