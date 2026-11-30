import * as React from "react";
import { cn } from "../lib/utils";
import { tone, clamp, type GoatTone } from "../lib/gallery-utils";
import { fmtMinutes } from "../lib/cal-utils";

export interface AvailabilityStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Busy level per slot, 0 (free) to 1 (fully booked). */
  values: number[];
  /** Hour of the first slot. */
  startHour?: number;
  /** Minutes per slot. */
  slotMinutes?: number;
  tone?: GoatTone;
  label?: string;
  /** Shows Free and Busy at the ends. */
  legend?: boolean;
}

/** One row of cells shaded by how busy each time slot is. Each cell has a text label for screen readers. */
const AvailabilityStrip = React.forwardRef<HTMLDivElement, AvailabilityStripProps>(
  ({ values, startHour = 9, slotMinutes = 60, tone: t = "primary", label = "Availability", legend = true, className, ...props }, ref) => (
    <div ref={ref} className={cn("grid gap-1", className)} {...props}>
      <ul aria-label={label} className="flex gap-0.5">
        {values.map((v, i) => {
          const level = clamp(v, 0, 1);
          const start = startHour * 60 + i * slotMinutes;
          const text = level === 0 ? "free" : level >= 1 ? "busy" : `${Math.round(level * 100)}% busy`;
          return (
            <li key={i} data-level={level} title={`${fmtMinutes(start)}: ${text}`} className="h-8 min-w-0 flex-1 overflow-hidden rounded-sm border border-border bg-muted">
              <span className="block h-full" style={{ background: tone(t, 0.15 + level * 0.85), opacity: level === 0 ? 0 : 1 }} />
              <span className="sr-only">{fmtMinutes(start)}, {text}</span>
            </li>
          );
        })}
      </ul>
      <div className="flex justify-between text-[10px] text-muted-foreground">
        <span>{fmtMinutes(startHour * 60)}</span>
        {legend ? <span>Free to busy</span> : null}
        <span>{fmtMinutes(startHour * 60 + values.length * slotMinutes)}</span>
      </div>
    </div>
  )
);
AvailabilityStrip.displayName = "AvailabilityStrip";
export { AvailabilityStrip };
