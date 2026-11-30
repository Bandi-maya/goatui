"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The capsize drill. */
export interface RowingclubCapsizeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const RowingclubCapsizeRow = React.forwardRef<HTMLDivElement, RowingclubCapsizeRowProps>(
  function RowingclubCapsizeRow(
    { className, note = 'the capsize drill gets logged after the practice; a display of props only', ...props },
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
          <p className="text-sm font-medium text-foreground">The capsize drill</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the log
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
          {done ? 'Logged' : 'Mark it logged'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? 'Logged; every name is ticked off the drill.'
            : 'An unlogged drill never happened.'}
        </p>
      </div>
    );
  }
);

export default RowingclubCapsizeRow;
