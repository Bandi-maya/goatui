"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SeedlibraryBorrowerCardStampedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  stamped?: boolean;
}

/** Seedlibrary borrower card stamped row: the borrower card and whether it is stamped. */
export const SeedlibraryBorrowerCardStampedRow = React.forwardRef<HTMLDivElement, SeedlibraryBorrowerCardStampedRowProps>(function SeedlibraryBorrowerCardStampedRow(
  { className, item = "Borrower card, member", note = "Stamped at the desk", stamped = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", stamped ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{stamped ? "Stamped" : "Not stamped"}</span>
    </div>
  );
});
