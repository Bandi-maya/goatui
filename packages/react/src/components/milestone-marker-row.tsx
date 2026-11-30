"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Milestone {
  id: string;
  title: string;
  /** Preformatted date, e.g. "12 Dec". */
  date: string;
  status?: "done" | "current" | "upcoming";
}

export interface MilestoneMarkerRowProps extends React.HTMLAttributes<HTMLOListElement> {
  milestones?: Milestone[];
}

const DEMO: Milestone[] = [
  { id: "m1", title: "Alpha", date: "20 Nov", status: "done" },
  { id: "m2", title: "Beta", date: "5 Dec", status: "current" },
  { id: "m3", title: "GA", date: "19 Dec", status: "upcoming" },
];

/** Milestone timeline marker row: diamonds on a line with dates. */
export const MilestoneMarkerRow = React.forwardRef<HTMLOListElement, MilestoneMarkerRowProps>(function MilestoneMarkerRow(
  { className, milestones = DEMO, ...props }, ref
) {
  return (
    <ol ref={ref} className={cn("flex w-full list-none items-start", className)} {...props}>
      {milestones.map((m, i) => (
        <li key={m.id} className="relative min-w-0 flex-1 text-center">
          {i > 0 && <span aria-hidden="true" className={cn("absolute left-[-50%] right-1/2 top-2 h-0.5", m.status === "done" ? "bg-primary/50" : "bg-border")} />}
          {i < milestones.length - 1 && <span aria-hidden="true" className={cn("absolute left-1/2 right-[-50%] top-2 h-0.5", m.status === "done" ? "bg-primary/50" : "bg-border")} />}
          <span
            aria-hidden="true"
            className={cn(
              "relative mx-auto block size-4 rotate-45 rounded-[3px] border-2",
              m.status === "done" && "border-primary bg-primary",
              m.status === "current" && "border-primary bg-background",
              (m.status ?? "upcoming") === "upcoming" && "border-border bg-background"
            )}
          />
          <span className="mt-2 block truncate px-1 text-xs font-medium text-foreground">{m.title}</span>
          <span className="block text-[11px] tabular-nums text-muted-foreground">{m.date}</span>
        </li>
      ))}
    </ol>
  );
});
