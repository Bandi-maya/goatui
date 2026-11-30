"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingEarRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Positions on the ear with whether each is booked. */
  spots: PiercingSpot[];
}

export interface PiercingSpot {
  id: string;
  /** Position on the ear. */
  place: "lobe" | "helix" | "tragus" | "conch" | "daith" | "rook";
  /** True when the position is booked. */
  booked: boolean;
}

/** An ear positions row. An ear drawn in outline with a dot at each position, solid when booked and a ring when free, a key under it, and a line in words (Ear 3 of 6 positions booked). States are props from the desk, nothing is advised. */
const PiercingEarRow = React.forwardRef<HTMLDivElement, PiercingEarRowProps>(({ spots, className, ...props }, ref) => {
  const at = { lobe: [34, 88], helix: [60, 14], tragus: [22, 52], conch: [42, 50], daith: [36, 36], rook: [50, 28] } as const;
  const n = spots.filter((s) => s.booked).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-start gap-4 text-foreground">
        <svg viewBox="0 0 80 100" className="h-24 w-20 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M30 94c-8-4-12-12-12-26V40C18 18 32 6 48 6c14 0 24 10 24 24 0 12-8 18-14 24-6 6-6 12-8 20-2 10-8 16-20 20z" />{spots.map((s) => (<circle key={s.id} cx={at[s.place][0]} cy={at[s.place][1]} r="5" fill={s.booked ? "currentColor" : "none"} className="stroke-foreground" />))}</svg>
        <ul className="flex flex-col gap-0.5 text-xs font-bold">{spots.map((s) => (<li key={s.id} className="flex gap-2"><span className="w-14">{s.place}</span><span className="font-semibold">{s.booked ? "booked" : "free"}</span></li>))}</ul>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{spots.length === 0 ? "Ear none listed" : `Ear ${n} of ${spots.length} positions booked`}</p>
    </div>
  );
});
PiercingEarRow.displayName = "PiercingEarRow";

export { PiercingEarRow };
