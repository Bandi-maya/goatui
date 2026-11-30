"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ProgressEvent {
  id: string;
  title: string;
  detail?: string;
  date: string;
  kind: "milestone" | "concern" | "award" | "note";
}
export interface StudentProgressTimelineProps extends Omit<LoaderBaseProps, "children"> {
  events: ProgressEvent[];
}

const KIND = { milestone: { n: "Milestone", c: "bg-primary", g: "M" }, concern: { n: "Concern", c: "bg-destructive", g: "!" }, award: { n: "Award", c: "bg-success", g: "A" }, note: { n: "Note", c: "bg-muted-foreground", g: "N" } } as const;

/** Vertical record of a student's milestones, concerns and awards, newest first as given. */
export const StudentProgressTimeline = React.forwardRef<HTMLDivElement, StudentProgressTimelineProps>(({ events, className, label = "Student progress", ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-md", className)} {...props}>
    <ol aria-label={label} className="m-0 grid list-none p-0">
      {events.map((e, i) => {
        const k = KIND[e.kind];
        return (
          <li key={e.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span aria-hidden="true" className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white", k.c)}>{k.g}</span>
              {i < events.length - 1 && <span aria-hidden="true" className="mt-1 w-px flex-1 bg-border" />}
            </div>
            <div className={cn("grid min-w-0 flex-1 content-start gap-0.5", i < events.length - 1 && "pb-4")}>
              <span className="flex items-baseline justify-between gap-2"><span className="truncate text-sm font-medium text-foreground"><span className="sr-only">{k.n}: </span>{e.title}</span><span className="shrink-0 text-[11px] text-muted-foreground">{e.date}</span></span>
              {e.detail && <span className="text-xs text-muted-foreground">{e.detail}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  </div>
));
StudentProgressTimeline.displayName = "StudentProgressTimeline";
