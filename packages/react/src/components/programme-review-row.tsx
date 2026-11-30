"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CalendarIcon } from "../lib/icons";

/** The six-weekly sit-down review of your programme. */
export interface ProgrammeReviewRowProps extends React.HTMLAttributes<HTMLDivElement> {
  rhythm?: string;
  nextDue?: string;
  covers?: string[];
}

export const ProgrammeReviewRow = React.forwardRef<HTMLDivElement, ProgrammeReviewRowProps>(
  function ProgrammeReviewRow(
    {
      className,
      rhythm = "every six weeks",
      nextDue = "the week of 14 December",
      covers = ["What felt good", "What felt hard", "What changes next"],
      ...props
    },
    ref
  ) {
    const [pencilled, setPencilled] = React.useState(false);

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
          <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <CalendarIcon className="h-4 w-4 text-primary" aria-hidden />
            Programme review
          </p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {rhythm}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Next one: {nextDue}.</p>
        <ul className="mt-2 space-y-1">
          {covers.map((item) => (
            <li key={item} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
              {item}
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-pressed={pencilled}
          onClick={() => setPencilled((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            pencilled ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {pencilled ? "Pencilled in" : "Pencil in my review"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {pencilled
            ? "Pencilled. Twenty minutes with a coffee, in the quiet corner."
            : "Reviews are part of every pack, never an extra."}
        </p>
      </div>
    );
  }
);

export default ProgrammeReviewRow;
