"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperTowpathRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Towpath entries, each with its count. */
  surfaces: LockkeeperSurface[];
}

export interface LockkeeperSurface {
  id: string;
  /** Surface as written, such as Gravel. */
  label: string;
  /** Towpath sections with this surface. */
  sections: number;
}

/** A towpath row. A strip mark for each surface with its section count, the largest solid, and a line in words (Towpath 3 surfaces, 12 sections, most Gravel). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperTowpathRow = React.forwardRef<HTMLDivElement, LockkeeperTowpathRowProps>(({ surfaces, className, ...props }, ref) => {
  const total = surfaces.reduce((a, x) => a + x.sections, 0);
  const top = Math.max(0, ...surfaces.map((x) => x.sections));
  const most = surfaces.find((x) => x.sections === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{surfaces.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 20L9 4h6l6 16z" /></svg><span>{x.sections}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{surfaces.length === 0 || !most || total === 0 ? "Towpath none surveyed" : `Towpath ${surfaces.length} ${surfaces.length === 1 ? "surface" : "surfaces"}, ${total} ${total === 1 ? "section" : "sections"}, most ${most.label}`}</p>
    </div>
  );
});
LockkeeperTowpathRow.displayName = "LockkeeperTowpathRow";

export { LockkeeperTowpathRow };
