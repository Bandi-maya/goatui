"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Guests are invited to write messages on the coffin. */
export interface CoffinSigningRowProps extends React.HTMLAttributes<HTMLDivElement> {
  coffinNote?: string;
  pensProvided?: boolean;
  signedSoFar?: number;
}

export const CoffinSigningRow = React.forwardRef<HTMLDivElement, CoffinSigningRowProps>(
  function CoffinSigningRow(
    {
      className,
      coffinNote = "a plain willow coffin, chosen for exactly this",
      pensProvided = true,
      signedSoFar = 12,
      ...props
    },
    ref
  ) {
    const [joining, setJoining] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Messages on the coffin</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {signedSoFar + (joining ? 1 : 0)} messages
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The family have chosen {coffinNote}. Everyone is welcome to write or draw a farewell before the
          service begins.
        </p>
        <button
          type="button"
          aria-pressed={joining}
          onClick={() => setJoining((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            joining ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {joining ? "You plan to write a message" : "I'd like to write a message"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {joining
            ? "Lovely. Pens are on the table by the coffin from half an hour before the service."
            : pensProvided
              ? "Pens are provided; the ink dries quickly and does not smudge."
              : "Please bring a soft marker pen."}
        </p>
      </div>
    );
  }
);

export default CoffinSigningRow;
