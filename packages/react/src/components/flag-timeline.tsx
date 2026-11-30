import * as React from "react";
import { cn } from "../lib/utils";
import type { TimelineEvent } from "./flow-types";

export interface FlagTimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  events: readonly TimelineEvent[];
  /** Minimum width of each event in px before the row scrolls sideways. */
  itemWidth?: number;
}

/** Horizontal line with pennants alternating above and below. Scrolls sideways when it does not fit. */
const FlagTimeline = React.forwardRef<HTMLOListElement, FlagTimelineProps>(({ events, itemWidth = 120, className, ...props }, ref) => (
  <div className={cn("max-w-full overflow-x-auto px-1", className)}>
    <ol ref={ref} className="m-0 list-none p-0 relative grid h-64 items-center" style={{ gridTemplateColumns: `repeat(${events.length}, minmax(${itemWidth}px, 1fr))` }} {...props}>
      <li aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-border" />
      {events.map((e, i) => (
        <li key={e.id} className="relative flex h-full flex-col items-center justify-center">
          <span aria-hidden className="z-10 h-3 w-3 rounded-full border-2 border-primary bg-background" />
          <span aria-hidden className={cn("absolute left-1/2 h-8 w-px bg-border", i % 2 === 0 ? "bottom-1/2 mb-1.5" : "top-1/2 mt-1.5")} />
          <div className={cn("absolute left-1/2 w-[calc(100%-12px)] -translate-x-1/2 rounded-md border border-border bg-card px-2 py-1.5 text-center", i % 2 === 0 ? "bottom-[calc(50%+2.5rem)]" : "top-[calc(50%+2.5rem)]")}>
            {e.date && <p className="text-[11px] tabular-nums text-muted-foreground">{e.date}</p>}
            <p className="truncate text-xs font-medium text-foreground">{e.title}</p>
          </div>
        </li>
      ))}
    </ol>
  </div>
));
FlagTimeline.displayName = "FlagTimeline";

export { FlagTimeline };
