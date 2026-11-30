"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Confirmation that someone has been brought into the funeral home's care. */
export interface IntoCareStatusRowProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  broughtAt?: string;
  restingAt?: string;
  phoneLine?: string;
}

export const IntoCareStatusRow = React.forwardRef<HTMLDivElement, IntoCareStatusRowProps>(
  function IntoCareStatusRow(
    {
      className,
      name = "Arthur Bell",
      broughtAt = "this morning at 6:40 AM",
      restingAt = "our Chapel of Rest on Mill Road",
      phoneLine = "01206 555 010, answered day and night",
      ...props
    },
    ref
  ) {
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
          <p className="text-sm font-medium text-foreground">In our care</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            Confirmed
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {name} was brought into our care {broughtAt}.
        </p>
        <p className="mt-1 text-sm text-foreground">He is resting at {restingAt}.</p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          If you need anything at any hour, call {phoneLine}.
        </p>
      </div>
    );
  }
);

export default IntoCareStatusRow;
