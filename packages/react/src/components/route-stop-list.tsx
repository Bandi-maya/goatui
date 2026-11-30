"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export interface RouteStop {
  id: string;
  name: string;
  address?: string;
  /** Preformatted, e.g. "14:20" or "ETA 15:05". */
  time?: string;
  state: "done" | "current" | "upcoming";
  /** e.g. "Drop-off" or "Pickup". */
  kind?: string;
}

export interface RouteStopListProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "title"> {
  title?: string;
  stops?: RouteStop[];
}

/** Route stop list: sequenced stops with done/current/upcoming states. */
export const RouteStopList = React.forwardRef<HTMLDivElement, RouteStopListProps>(function RouteStopList(
  { className, title = "Route", stops = [], ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      <ol className="space-y-0" {...props}>
        {stops.map((s, i) => (
          <li key={s.id} className="relative flex gap-3 pb-4 last:pb-0">
            {i < stops.length - 1 && (
              <span aria-hidden className={cn("absolute start-[9px] top-5 h-full w-0.5", s.state === "done" ? "bg-success/40" : "bg-border")} />
            )}
            <span aria-hidden className={cn(
              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border",
              s.state === "done" && "border-success bg-success text-success-foreground",
              s.state === "current" && "border-primary bg-primary text-primary-foreground",
              s.state === "upcoming" && "border-border bg-background"
            )}>
              {s.state === "done" ? <TickIcon size={12} /> : <span className={cn("text-[9px] font-bold tabular-nums", s.state === "upcoming" && "text-muted-foreground")}>{i + 1}</span>}
            </span>
            <div className="min-w-0 flex-1">
              <p className={cn("text-sm font-medium", s.state === "upcoming" ? "text-muted-foreground" : "text-foreground")}>
                {s.name}
                {s.kind && <span className="ms-2 rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{s.kind}</span>}
              </p>
              <p className="text-xs text-muted-foreground">
                {s.address}
                {s.address && s.time && " · "}
                {s.time && <span className="tabular-nums">{s.time}</span>}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
});
