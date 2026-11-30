"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerClimbRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Climb in metres by course. */
  climbs: OrienteerClimb[];
}

export interface OrienteerClimb {
  id: string;
  /** Course as written. */
  label: string;
  /** Climb in metres. */
  metres: number;
}

/** A course climb row. One line for each course with a bar sized by its climb and the metres at the right, and a line in words (Climb Red 120 m, Blue 60 m, most Red). Metres are props from the tent, nothing is advised. */
const OrienteerClimbRow = React.forwardRef<HTMLDivElement, OrienteerClimbRowProps>(({ climbs, className, ...props }, ref) => {
  const max = Math.max(1, ...climbs.map((c) => c.metres));
  const top = climbs.reduce((a, c) => (c.metres > a.metres ? c : a), climbs[0]);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{climbs.map((c) => (<li key={c.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-14 shrink-0">{c.label}</span><span className="relative h-3 flex-1 rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(c.metres / max) * 100}%` }} /></span><span className="w-12 text-right tabular-nums">{`${c.metres} m`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{climbs.length === 0 ? "Climb none" : `Climb ${climbs.map((c) => `${c.label} ${c.metres} m`).join(", ")}, most ${top.label}`}</p>
    </div>
  );
});
OrienteerClimbRow.displayName = "OrienteerClimbRow";

export { OrienteerClimbRow };
