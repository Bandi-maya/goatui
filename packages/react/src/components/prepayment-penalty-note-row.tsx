"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FileIcon } from "../lib/icons";

/** The prepayment fine print, surfaced before the customer learns it the hard way. */
export interface PrepaymentPenaltyNoteRowProps extends React.HTMLAttributes<HTMLDivElement> {
  rateType?: string;
  penaltyLabel?: string;
  freeAllowanceLabel?: string;
}

export const PrepaymentPenaltyNoteRow = React.forwardRef<HTMLDivElement, PrepaymentPenaltyNoteRowProps>(
  function PrepaymentPenaltyNoteRow(
    {
      className,
      rateType = "Floating rate",
      penaltyLabel = "No charge on prepayment",
      freeAllowanceLabel = "Part-pay up to 25% of principal per year, free",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-start gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
          <FileIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">{penaltyLabel}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {rateType} loan. {open ? freeAllowanceLabel + ". Beyond that, 2% of the prepaid amount." : "Terms apply on large part-payments."}
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="shrink-0 rounded-full border border-border bg-transparent px-2.5 py-1 text-xs text-muted-foreground hover:border-primary/50"
        >
          {open ? "Less" : "Details"}
        </button>
      </div>
    );
  }
);

export default PrepaymentPenaltyNoteRow;
