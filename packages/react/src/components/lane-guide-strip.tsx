"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LaneArrow = "left" | "straight" | "right" | "straight-left" | "straight-right";

export interface Lane { arrow: LaneArrow; /** Lane is on the route. */ active: boolean }

export interface LaneGuideStripProps extends React.HTMLAttributes<HTMLDivElement> {
  lanes: readonly Lane[];
}

const P: Record<LaneArrow, string> = { left: "M12 16V9H6M9 6L6 9l3 3", straight: "M10 16V4M7 7l3-3 3 3", right: "M8 16V9h6M11 6l3 3-3 3", "straight-left": "M11 16V4M8 7l3-3 3 3M11 11H6M8 9l-2 2 2 2", "straight-right": "M9 16V4M6 7l3-3 3 3M9 11h5M12 9l2 2-2 2" };
const W: Record<LaneArrow, string> = { left: "left", straight: "straight", right: "right", "straight-left": "straight or left", "straight-right": "straight or right" };

/** Lane guidance for a junction. One box per lane with its arrow. Lanes on your route are filled, and others are outlined and dashed, and a sentence names which lanes to use. */
const LaneGuideStrip = React.forwardRef<HTMLDivElement, LaneGuideStripProps>(({ lanes, className, ...props }, ref) => {
  const use = lanes.map((l, i) => (l.active ? i + 1 : 0)).filter(Boolean);
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-2", className)} {...props}>
      <ul aria-label="Lanes" className="flex justify-center gap-1">{lanes.map((l, i) => <li key={i} aria-label={`Lane ${i + 1}, ${W[l.arrow]}${l.active ? ", use this lane" : ""}`} className={cn("flex h-12 w-10 items-center justify-center rounded-md border-2 border-foreground", l.active ? "bg-foreground text-background" : "border-dashed text-muted-foreground")}><svg aria-hidden viewBox="0 0 20 20" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={P[l.arrow]} /></svg></li>)}</ul>
      <p className="mt-1 text-center text-xs font-semibold text-foreground">{use.length ? `Use lane${use.length > 1 ? "s" : ""} ${use.join(" and ")} of ${lanes.length}` : "Any lane"}</p>
    </div>
  );
});
LaneGuideStrip.displayName = "LaneGuideStrip";

export { LaneGuideStrip };
