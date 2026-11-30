"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface AssignmentDueRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  course?: string;
  /** Display due line, e.g. "Due Fri, 11:59 PM". */
  due: string;
  status?: "upcoming" | "due-soon" | "overdue" | "submitted";
  /** Points line, e.g. "20 pts". */
  points?: string;
  href?: string;
}

const STATUS_STYLE: Record<NonNullable<AssignmentDueRowProps["status"]>, { label: string; cls: string }> = {
  upcoming: { label: "Upcoming", cls: "bg-muted text-muted-foreground" },
  "due-soon": { label: "Due soon", cls: "bg-warning/10 text-warning" },
  overdue: { label: "Overdue", cls: "bg-destructive/10 text-destructive" },
  submitted: { label: "Submitted", cls: "bg-success/10 text-success" },
};

/** Assignment due row: title, course, due line and a status pill. */
const AssignmentDueRow = React.forwardRef<HTMLElement, AssignmentDueRowProps>(
  ({ className, "aria-label": ariaLabel, title, course, due, status = "upcoming", points, href, ...props }, ref) => {
    const s = STATUS_STYLE[status];
    const inner = (
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        <span
          aria-hidden
          className={cn(
            "inline-flex size-9 shrink-0 items-center justify-center rounded-xl",
            status === "submitted" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
          )}
        >
          {status === "submitted" ? (
            <IconCheck size={16} />
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
            </svg>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn("truncate text-sm font-medium", status === "submitted" ? "text-muted-foreground" : "text-foreground")}>{title}</p>
          <p className="truncate text-xs text-muted-foreground">
            {course ? `${course} · ` : ""}
            <span className="tabular-nums">{due}</span>
          </p>
        </div>
        {points && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{points}</span>}
        <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium", s.cls)}>{s.label}</span>
      </div>
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        {href ? (
          <a href={href} className="block transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {inner}
          </a>
        ) : (
          inner
        )}
      </section>
    );
  }
);
AssignmentDueRow.displayName = "AssignmentDueRow";

export { AssignmentDueRow };
