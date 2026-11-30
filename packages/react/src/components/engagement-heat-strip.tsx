import * as React from "react";
import { cn } from "../lib/utils";

export interface EngagementHeatStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Touch count for each week, oldest first. */
  weeks: number[];
  label?: string;
}

/** A row of weekly cells showing how often the customer was in touch. Darker cells mean more activity and an empty week stays outlined, so a gap is easy to see. */
const EngagementHeatStrip = React.forwardRef<HTMLDivElement, EngagementHeatStripProps>(({ weeks, label = "Activity", className, ...props }, ref) => {
  const max = Math.max(1, ...weeks);
  const active = weeks.filter((w) => w > 0).length;
  return (
    <div ref={ref} className={cn("w-[22rem] max-w-full", className)} {...props}>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm"><span className="font-medium text-foreground">{label}</span><span className="text-xs tabular-nums text-muted-foreground">Active {active} of {weeks.length} weeks</span></div>
      <div role="img" aria-label={label + ": " + weeks.join(", ") + " touches by week, oldest first"} className="flex gap-1">
        {weeks.map((w, i) => <span key={i} aria-hidden className={cn("h-8 min-w-0 flex-1 rounded-full", w === 0 ? "border border-border" : "bg-emerald-500")} style={w === 0 ? undefined : { opacity: 0.25 + 0.75 * (w / max) }} />)}
      </div>
    </div>
  );
});
EngagementHeatStrip.displayName = "EngagementHeatStrip";
export { EngagementHeatStrip };
