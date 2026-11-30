"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CalendarIcon } from "../lib/icons";

/** When and where to collect the ashes, and what to bring. */
export interface AshesCollectionRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  name?: string;
  readyFrom?: string;
  collectFrom?: string;
  hours?: string;
  bringNote?: string;
  onConfirm?: () => void;
}

export const AshesCollectionRow = React.forwardRef<HTMLDivElement, AshesCollectionRowProps>(
  function AshesCollectionRow(
    {
      className,
      name = "Arthur's ashes",
      readyFrom = "Friday 5 December",
      collectFrom = "the Mill Road office",
      hours = "weekdays, 9 AM - 4:30 PM",
      bringNote = "Please bring photo ID. Only the named applicant can collect.",
      onConfirm,
      ...props
    },
    ref
  ) {
    const [planned, setPlanned] = React.useState(false);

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
            Collecting the ashes
          </p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              planned ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {planned ? "Visit planned" : "Ready soon"}
          </span>
        </div>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Ready from</dt>
            <dd className="tabular-nums text-foreground">{readyFrom}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Collect from</dt>
            <dd className="text-foreground">{collectFrom}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Open</dt>
            <dd className="tabular-nums text-foreground">{hours}</dd>
          </div>
        </dl>
        <p className="mt-2 rounded-md bg-muted px-2 py-1.5 text-xs text-muted-foreground">{bringNote}</p>
        <button
          type="button"
          onClick={() => {
            setPlanned(true);
            onConfirm?.();
          }}
          disabled={planned}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] disabled:opacity-60 motion-reduce:transition-none"
        >
          Let us know when you'll come
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {planned
            ? `Thank you. We will have ${name} ready for you at the desk.`
            : "There is no rush; we keep them safely for as long as you need."}
        </p>
      </div>
    );
  }
);

export default AshesCollectionRow;
