"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiveSiteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dive site name. */
  site: string;
  /** Site depth in metres. */
  depth: number;
  /** Depth limit listed for the diver's certification, in metres. Supplied by the parent. */
  certDepth: number;
  /** Depth that fills the gauge, in metres. Defaults to 40. */
  scale?: number;
  /** Note, for example Wall dive with a gentle current. */
  note?: string;
}

/** A dive site and depth row. The site, a depth gauge with a bar for the site depth and a tick for the depth listed for the diver's certification, and both figures in words (Site depth 18 m, your level lists 30 m). When the site is deeper than the listed depth it says Deeper than your listed depth and takes a dashed frame. Figures are props, nothing is advised. */
const DiveSiteRow = React.forwardRef<HTMLDivElement, DiveSiteRowProps>(({ site, depth, certDepth, scale = 40, note, className, ...props }, ref) => {
  const over = depth > certDepth;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", over ? "border-dashed border-warning" : "border-border", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{site}</p>
      <div role="img" aria-label={`Site depth ${depth} metres, certification lists ${certDepth} metres`} className="relative mt-2 h-3 w-full rounded-md border-2 border-border"><div className="h-full rounded-sm bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${Math.min(100, (depth / scale) * 100)}%` }} /><span aria-hidden className="absolute -bottom-1 -top-1 w-0.5 bg-primary" style={{ left: `${Math.min(100, (certDepth / scale) * 100)}%` }} /></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">Site depth {depth} m, your level lists {certDepth} m{over ? ", Deeper than your listed depth" : ""}</p>
      {note && <p className="break-words text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
DiveSiteRow.displayName = "DiveSiteRow";

export { DiveSiteRow };
