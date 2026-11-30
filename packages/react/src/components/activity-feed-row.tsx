"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ActivityKind = "call" | "email" | "meeting" | "note" | "task";
export interface ActivityFeedRowProps extends Omit<LoaderBaseProps, "children" | "title"> {
  kind: ActivityKind;
  title: string;
  detail?: string;
  /** Who did it. */
  actor?: string;
  time: string;
  /** Hide the connector line on the last row. */
  last?: boolean;
}

const KIND: Record<ActivityKind, { name: string; cls: string; glyph: string }> = {
  call: { name: "Call", cls: "bg-success/15 text-success", glyph: "C" },
  email: { name: "Email", cls: "bg-primary/15 text-primary", glyph: "E" },
  meeting: { name: "Meeting", cls: "bg-warning/15 text-foreground", glyph: "M" },
  note: { name: "Note", cls: "bg-muted text-muted-foreground", glyph: "N" },
  task: { name: "Task", cls: "bg-destructive/15 text-destructive", glyph: "T" },
};

/** Timeline row for a CRM activity. Stack rows and set last on the final one. */
export const ActivityFeedRow = React.forwardRef<HTMLDivElement, ActivityFeedRowProps>(({ kind, title, detail, actor, time, last, className, label, ...props }, ref) => {
  const k = KIND[kind];
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `${k.name}: ${title}`} className={cn("relative box-border flex w-full max-w-md gap-3", className)} {...props}>
      <div className="flex flex-col items-center">
        <span aria-hidden="true" className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold", k.cls)}>{k.glyph}</span>
        {!last && <span aria-hidden="true" className="mt-1 w-px flex-1 bg-border" />}
      </div>
      <div className={cn("grid min-w-0 flex-1 content-start gap-0.5", !last && "pb-4")}>
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-sm font-medium text-foreground">{title}</span>
          <span className="shrink-0 text-[11px] text-muted-foreground">{time}</span>
        </div>
        {detail && <span className="text-xs text-muted-foreground">{detail}</span>}
        {actor && <span className="text-[11px] text-muted-foreground">by {actor}</span>}
      </div>
    </div>
  );
});
ActivityFeedRow.displayName = "ActivityFeedRow";
