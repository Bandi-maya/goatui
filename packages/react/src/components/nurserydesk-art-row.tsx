"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskArtRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pieces pinned on the wall. */
  pinned: number;
  /** Frames on the display wall. */
  frames: number;
}


/** A display wall row. A grid of frames, a heavy frame with a sun mark for each pinned piece and an empty dashed frame for the rest, and a line in words (Wall 5 of 8 frames filled, 3 empty, or All 8 frames filled). Counts are props from the desk, nothing is advised. */
const NurserydeskArtRow = React.forwardRef<HTMLDivElement, NurserydeskArtRowProps>(({ pinned, frames, className, ...props }, ref) => {
  const p = Math.min(pinned, frames);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="grid grid-cols-4 gap-1.5">{Array.from({ length: frames }, (_, i) => (<span key={i} className={cn("flex h-9 items-center justify-center rounded-md border-2 border-foreground", i < p ? "bg-card" : "border-dashed bg-card")}>{i < p ? <span className="h-3 w-3 rounded-full bg-foreground" /> : null}</span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{p >= frames ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{p >= frames ? `All ${frames} frames filled` : `Wall ${p} of ${frames} frames filled, ${frames - p} empty`}</p>
    </div>
  );
});
NurserydeskArtRow.displayName = "NurserydeskArtRow";

export { NurserydeskArtRow };
