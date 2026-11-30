"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairSponsorsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sponsors with spots aired and owed. */
  sponsors: StudioonairSponsor[];
}

export interface StudioonairSponsor {
  id: string;
  /** Sponsor as written. */
  label: string;
  /** Spots aired. */
  aired: number;
  /** Spots owed in all. */
  owed: number;
}

/** A sponsor spots row. One line for each sponsor with a gauge of spots aired against spots owed and the two counts, and a line in words (Sponsors 3 listed, 7 of 12 spots aired). Counts are props from the desk, nothing is advised. */
const StudioonairSponsorsRow = React.forwardRef<HTMLDivElement, StudioonairSponsorsRowProps>(({ sponsors, className, ...props }, ref) => {
  const aired = sponsors.reduce((a, s) => a + Math.min(s.aired, s.owed), 0);
  const owed = sponsors.reduce((a, s) => a + s.owed, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{sponsors.map((s) => (<li key={s.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-16 shrink-0 truncate">{s.label}</span><span className="relative h-3 flex-1 rounded-md border-2 border-foreground"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${s.owed > 0 ? Math.min(100, (s.aired / s.owed) * 100) : 0}%` }} /></span><span className="w-10 text-right tabular-nums">{`${s.aired}/${s.owed}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sponsors ${sponsors.length} listed, ${aired} of ${owed} spots aired`}</p>
    </div>
  );
});
StudioonairSponsorsRow.displayName = "StudioonairSponsorsRow";

export { StudioonairSponsorsRow };
