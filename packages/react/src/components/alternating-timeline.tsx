import * as React from "react";
import { cn } from "../lib/utils";
import type { TimelineEvent } from "./flow-types";

export interface AlternatingTimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  events: readonly TimelineEvent[];
}

/** Center line with cards that switch sides on wide screens and stack to one column on narrow ones. */
const AlternatingTimeline = React.forwardRef<HTMLOListElement, AlternatingTimelineProps>(({ events, className, ...props }, ref) => (
  <ol ref={ref} className={cn("m-0 list-none p-0 relative flex w-full max-w-3xl flex-col gap-4 md:min-w-[36rem] before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-0.5 before:rounded-full before:bg-border md:before:left-1/2 md:before:-translate-x-1/2", className)} {...props}>
    {events.map((e, i) => (
      <li key={e.id} className={cn("relative pl-8 md:w-1/2 md:pl-0", i % 2 === 0 ? "md:pr-8 md:text-right" : "md:ml-auto md:pl-8")}>
        <span aria-hidden className={cn("absolute left-0 top-3 h-4 w-4 rounded-full border-2 border-primary bg-background", i % 2 === 0 ? "md:left-auto md:-right-2" : "md:-left-2")} />
        <div className="min-w-[14rem] rounded-xl border border-border bg-card p-3 md:min-w-[16rem] md:inline-block md:text-left">
          {e.date && <p className="text-xs tabular-nums text-muted-foreground">{e.date}</p>}
          <p className="text-sm font-medium text-foreground">{e.title}</p>
          {e.description && <p className="mt-1 text-sm text-muted-foreground">{e.description}</p>}
        </div>
      </li>
    ))}
  </ol>
));
AlternatingTimeline.displayName = "AlternatingTimeline";

export { AlternatingTimeline };
