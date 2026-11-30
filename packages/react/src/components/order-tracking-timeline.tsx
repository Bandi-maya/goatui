"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export interface TrackingEvent {
  id: string;
  label: string;
  /** Preformatted, e.g. "29 Nov, 14:20". */
  time?: string;
  location?: string;
  state: "done" | "current" | "pending";
}

export interface OrderTrackingTimelineProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  events?: TrackingEvent[];
  /** Map render slot (iframe, image, map component). */
  mapSlot?: React.ReactNode;
  mapLabel?: string;
}

/** Order tracking timeline with status events and a map slot. */
export const OrderTrackingTimeline = React.forwardRef<HTMLDivElement, OrderTrackingTimelineProps>(function OrderTrackingTimeline(
  { className, title = "Tracking", events = [], mapSlot, mapLabel = "Delivery map", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {mapSlot && (
        <div role="img" aria-label={mapLabel} className="mt-3 aspect-[2/1] w-full overflow-hidden rounded-lg border border-border bg-muted">
          {mapSlot}
        </div>
      )}
      <ol className="mt-4 space-y-0">
        {events.map((e, i) => (
          <li key={e.id} className="relative flex gap-3 pb-4 last:pb-0">
            {i < events.length - 1 && (
              <span aria-hidden className={cn("absolute start-[9px] top-5 h-full w-0.5", e.state === "done" ? "bg-success/40" : "bg-border")} />
            )}
            <span aria-hidden className={cn(
              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border",
              e.state === "done" && "border-success bg-success text-success-foreground",
              e.state === "current" && "border-primary bg-primary/10 text-primary",
              e.state === "pending" && "border-border bg-background text-transparent"
            )}>
              {e.state === "done" ? <TickIcon size={12} /> : e.state === "current" ? <span className="size-2 animate-pulse rounded-full bg-primary" /> : <span className="size-2 rounded-full bg-muted" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className={cn("text-sm font-medium", e.state === "pending" ? "text-muted-foreground" : "text-foreground")}>{e.label}</p>
              <p className="text-xs text-muted-foreground">
                {e.time && <span className="tabular-nums">{e.time}</span>}
                {e.time && e.location && " · "}
                {e.location}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
});
