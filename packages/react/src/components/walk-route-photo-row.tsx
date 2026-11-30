"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RouteStop {
  place: string;
  time: string;
}

/** Photos from today's walk, along the route. */
export interface WalkRoutePhotoRowProps extends React.HTMLAttributes<HTMLDivElement> {
  route?: string;
  walker?: string;
  photoCount?: number;
  stops?: RouteStop[];
}

export const WalkRoutePhotoRow = React.forwardRef<HTMLDivElement, WalkRoutePhotoRowProps>(
  function WalkRoutePhotoRow(
    {
      className,
      route = "the riverside loop",
      walker = "Bea",
      photoCount = 6,
      stops = [
        { place: "the willow gate", time: "10:05" },
        { place: "the duck pond bend", time: "10:20" },
        { place: "the old footbridge", time: "10:35" },
        { place: "the meadow gap", time: "10:50" },
      ],
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Walk photos</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {photoCount} today
          </span>
        </div>
        <div className="mt-2 flex gap-1.5">
          {stops.map((s, i) => (
            <div
              key={s.place}
              className={cn(
                "h-12 flex-1 rounded-md",
                i % 3 === 0 && "bg-primary/10",
                i % 3 === 1 && "bg-success/10",
                i % 3 === 2 && "bg-muted"
              )}
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="mt-2 text-sm text-foreground">
          {walker} walked {route} and snapped along the way.
        </p>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            open ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {open ? "Hide the route" : "See where they were taken"}
        </button>
        {open && (
          <ul className="mt-2 space-y-1">
            {stops.map((s) => (
              <li key={s.place} className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>{s.place}</span>
                <span className="tabular-nums">{s.time}</span>
              </li>
            ))}
          </ul>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "Every photo is pinned to the route, so you can see the walk unfold."
            : "The full set lands in your evening report."}
        </p>
      </div>
    );
  }
);

export default WalkRoutePhotoRow;
