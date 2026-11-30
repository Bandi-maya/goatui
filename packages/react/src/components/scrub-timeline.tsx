"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import type { TimelineEvent } from "./flow-types";

export interface ScrubTimelineProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  events: readonly TimelineEvent[];
  /** Controlled selected event index, 0-based. */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}

/** Drag a handle across event ticks. Built on a native range input, so keyboard and screen readers work. */
const ScrubTimeline = React.forwardRef<HTMLDivElement, ScrubTimelineProps>(({ events, index, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
  const [i, setI] = useControllable(index, defaultIndex, onIndexChange);
  const max = Math.max(events.length - 1, 1);
  const ev = events[i];
  return (
    <div ref={ref} className={cn("flex w-[28rem] min-w-0 max-w-full flex-col gap-3", className)} {...props}>
      <div className="relative h-10">
        <div aria-hidden className="absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border">
          <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out" style={{ width: `${(i / max) * 100}%` }} />
          {events.map((e, k) => (
            <span key={e.id} className={cn("absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full", k <= i ? "bg-primary" : "bg-muted-foreground/50")} style={{ left: `${(k / max) * 100}%` }} />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={events.length - 1}
          step={1}
          value={i}
          aria-label="Timeline position"
          aria-valuetext={ev ? `${ev.title}${ev.date ? `, ${ev.date}` : ""}` : undefined}
          onChange={(e) => setI(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-grab appearance-none bg-transparent focus-visible:outline-none active:cursor-grabbing [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-background [&::-moz-range-track]:bg-transparent [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-background [&:focus-visible::-webkit-slider-thumb]:ring-2 [&:focus-visible::-webkit-slider-thumb]:ring-ring"
        />
      </div>
      {ev && (
        <div className="rounded-md border border-border bg-card p-3" aria-live="polite">
          {ev.date && <p className="text-xs tabular-nums text-muted-foreground">{ev.date}</p>}
          <p className="text-sm font-medium text-foreground">{ev.title}</p>
          {ev.description && <p className="mt-1 text-sm text-muted-foreground">{ev.description}</p>}
        </div>
      )}
    </div>
  );
});
ScrubTimeline.displayName = "ScrubTimeline";

export { ScrubTimeline };
