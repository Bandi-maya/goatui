"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "../lib/icons";

/** What coroner involvement means, and what happens next. */
export interface CoronerCaseRowProps extends React.HTMLAttributes<HTMLDivElement> {
  stage?: string;
  expectedDays?: string;
  explainer?: string;
}

export const CoronerCaseRow = React.forwardRef<HTMLDivElement, CoronerCaseRowProps>(
  function CoronerCaseRow(
    {
      className,
      stage = "The coroner is reviewing the doctor's report",
      expectedDays = "usually two to five working days",
      explainer = "When a death is sudden or unexplained, the coroner must look into it. This is routine and nobody is in trouble. Most reviews finish without an inquest, and we can start planning the funeral in the meantime.",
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
          <p className="text-sm font-medium text-foreground">The coroner is involved</p>
          <span className="rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
            In review
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">{stage}.</p>
        <p className="mt-1 text-xs text-muted-foreground">This takes {expectedDays}.</p>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mt-3 flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          <ChevronDownIcon className={cn("h-3.5 w-3.5 transition-transform motion-reduce:transition-none", open && "rotate-180")} aria-hidden />
          {open ? "Hide what this means" : "What does this mean?"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open ? explainer : "We will call you the moment the coroner releases the paperwork."}
        </p>
      </div>
    );
  }
);

export default CoronerCaseRow;
