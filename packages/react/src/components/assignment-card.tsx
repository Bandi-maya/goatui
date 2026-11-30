"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type AssignmentState = "todo" | "submitted" | "graded";
export interface AssignmentCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  subject: string;
  /** Due date as ISO (YYYY-MM-DD). */
  due: string;
  /** Today as ISO. Pass it in so the card stays pure and testable. */
  today: string;
  state: AssignmentState;
  grade?: string;
  onOpen?: () => void;
}

function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
}

/** Assignment card with a due state: overdue, due today, due soon or later. Submitted and graded work shows its result instead. */
export const AssignmentCard = React.forwardRef<HTMLDivElement, AssignmentCardProps>(({ title, subject, due, today, state, grade, onOpen, className, label, ...props }, ref) => {
  const d = daysBetween(today, due);
  const due_ = state !== "todo" ? null : d < 0 ? { t: `Overdue by ${-d} ${-d === 1 ? "day" : "days"}`, c: "bg-destructive/15 text-destructive" } : d === 0 ? { t: "Due today", c: "bg-warning/20 text-foreground" } : d <= 2 ? { t: `Due in ${d} ${d === 1 ? "day" : "days"}`, c: "bg-warning/20 text-foreground" } : { t: `Due ${due}`, c: "bg-muted text-muted-foreground" };
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `${title}, ${subject}`} className={cn("box-border w-full max-w-sm", className)} {...props}>
      <button type="button" onClick={onOpen} className="box-border grid w-full appearance-none gap-2 rounded-xl border border-border bg-card p-3 text-left transition-transform active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">
        <span className="flex items-start justify-between gap-2">
          <span className="grid min-w-0 gap-0.5"><span className="truncate text-sm font-semibold text-foreground">{title}</span><span className="text-xs text-muted-foreground">{subject}</span></span>
          {state === "graded" && <span className="shrink-0 text-base font-semibold tabular-nums text-foreground">{grade}</span>}
        </span>
        {due_ && <span className={cn("w-fit rounded-full px-2 py-0.5 text-[11px] font-semibold", due_.c)}>{due_.t}</span>}
        {state === "submitted" && <span className="w-fit rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">Submitted, waiting for grade</span>}
        {state === "graded" && <span className="w-fit rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-semibold text-success">Graded</span>}
      </button>
    </div>
  );
});
AssignmentCard.displayName = "AssignmentCard";
