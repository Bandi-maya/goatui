"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkAscentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Total ascent in metres. */
  ascent: number;
  /** Total descent in metres. */
  descent: number;
  /** Heights in metres along the route, in order, for the profile line. */
  profile: number[];
}

/** An ascent and descent row. Ascent and descent in metres, the highest and lowest point, and a profile line drawn from the heights given. The line has a text alternative that states the range. Heights are props. */
const WalkAscentRow = React.forwardRef<HTMLDivElement, WalkAscentRowProps>(({ ascent, descent, profile, className, ...props }, ref) => {
  const hi = Math.max(...profile);
  const lo = Math.min(...profile);
  const span = Math.max(hi - lo, 1);
  const pts = profile.map((h, i) => `${profile.length === 1 ? 0 : (i / (profile.length - 1)) * 100},${28 - ((h - lo) / span) * 24}`).join(" ");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Up {ascent} m, down {descent} m</p>
      <svg role="img" aria-label={`Profile from ${lo} to ${hi} metres`} viewBox="0 0 100 32" preserveAspectRatio="none" className="mt-1 h-16 w-full text-foreground"><polyline points={pts} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
      <p className="text-xs text-muted-foreground">Highest point {hi.toLocaleString("en-US")} m, lowest point {lo.toLocaleString("en-US")} m</p>
    </div>
  );
});
WalkAscentRow.displayName = "WalkAscentRow";

export { WalkAscentRow };
