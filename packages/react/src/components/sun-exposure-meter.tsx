"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SunLevel = 1 | 2 | 3 | 4;

export interface SunExposureMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What the spot gets now. */
  level: SunLevel;
  /** What the plant wants. Adds a marker and a verdict sentence. */
  needs?: SunLevel;
  label?: string;
}

const NAMES = ["Shade", "Part shade", "Part sun", "Full sun"] as const;
const HOURS = ["under 2 h", "2 to 4 h", "4 to 6 h", "6 h or more"] as const;

/** A four step meter for how much sun a spot gets: Shade, Part shade, Part sun and Full sun, with hours. A marker shows what the plant needs, and a sentence says whether the spot is too dark, too bright or right. */
const SunExposureMeter = React.forwardRef<HTMLDivElement, SunExposureMeterProps>(({ level, needs, label = "Sunlight", className, ...props }, ref) => {
  const verdict = needs === undefined ? "" : level === needs ? "Right for this plant." : level < needs ? `Too dark. It wants ${NAMES[needs - 1].toLowerCase()}.` : `Too bright. It wants ${NAMES[needs - 1].toLowerCase()}.`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{label}</p><p className="text-sm text-foreground"><span className="font-semibold">{NAMES[level - 1]}</span> <span className="text-xs text-muted-foreground">{HOURS[level - 1]}</span></p></div>
      <div role="img" aria-label={`${NAMES[level - 1]}, step ${level} of 4`} className="mt-2 grid grid-cols-4 gap-1">{NAMES.map((n, i) => (
        <div key={n} className="flex flex-col items-center gap-1">
          <span className={cn("h-3 w-full rounded-sm border-2 border-foreground", i < level ? "bg-foreground" : "bg-transparent")} />
          <span className="text-xs text-muted-foreground">{needs === i + 1 ? "Needs" : ""}</span>
          {needs === i + 1 && <svg aria-hidden viewBox="0 0 12 8" className="-mt-1 h-2 w-3"><path d="M6 0l6 8H0z" fill="currentColor" className="text-foreground" /></svg>}
        </div>
      ))}</div>
      {verdict && <p className="mt-1 text-xs text-muted-foreground">{verdict}</p>}
    </div>
  );
});
SunExposureMeter.displayName = "SunExposureMeter";

export { SunExposureMeter };
