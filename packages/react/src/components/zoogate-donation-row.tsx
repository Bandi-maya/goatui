"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The conservation donation box. */
export interface ZoogateDonationRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const ZoogateDonationRow = React.forwardRef<HTMLDivElement, ZoogateDonationRowProps>(
  function ZoogateDonationRow(
    { className, note = 'the conservation donation box sits by the exit; it gets emptied and counted at close', ...props },
    ref
  ) {
    const [done, setDone] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The conservation donation box</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            by the exit
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={done}
          onClick={() => setDone((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            done ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {done ? 'Emptied' : 'Mark it emptied'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? 'Emptied and counted; the red pandas fund does well today.'
            : 'A full box is a counting job at midnight.'}
        </p>
      </div>
    );
  }
);

export default ZoogateDonationRow;
