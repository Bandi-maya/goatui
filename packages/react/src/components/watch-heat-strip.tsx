"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WatchHeatStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Share of students watching each segment, 0 to 100. */
  segments: readonly number[];
  /** Seconds each segment covers. */
  segmentSeconds?: number;
  /** Video name. */
  video: string;
}

const t = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A video watch time heat strip. One cell per segment, where taller and denser cells mean more students watched it, so height carries the value as well as shade. A summary names the most watched start time and the biggest drop. */
const WatchHeatStrip = React.forwardRef<HTMLDivElement, WatchHeatStripProps>(({ segments, segmentSeconds = 30, video, className, ...props }, ref) => {
  const peak = segments.reduce((b, v, i) => (v > segments[b] ? i : b), 0);
  let drop = 0, dropAt = 0;
  for (let i = 1; i < segments.length; i++) { const d = segments[i - 1] - segments[i]; if (d > drop) { drop = d; dropAt = i; } }
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{video}</p>
      <div role="img" aria-label={`Watch time by segment, most watched at ${t(peak * segmentSeconds)}`} className="mt-2 flex h-14 items-end gap-px">
        {segments.map((v, i) => {
          const lvl = v >= 75 ? 3 : v >= 50 ? 2 : v >= 25 ? 1 : 0;
          return <span key={i} className={cn("flex-1 rounded-sm", ["bg-foreground/20", "bg-foreground/45", "bg-foreground/70", "bg-foreground"][lvl], i === peak && "outline outline-2 outline-offset-1 outline-foreground")} style={{ height: `${Math.max(8, v)}%` }} />;
        })}
      </div>
      <div className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>0:00</span><span>{t(segments.length * segmentSeconds)}</span></div>
      <p className="mt-2 text-xs text-foreground">Most watched from {t(peak * segmentSeconds)}.{drop >= 10 ? ` Biggest drop at ${t(dropAt * segmentSeconds)}, down ${Math.round(drop)} points.` : " No sharp drop."}</p>
    </div>
  );
});
WatchHeatStrip.displayName = "WatchHeatStrip";

export { WatchHeatStrip };
