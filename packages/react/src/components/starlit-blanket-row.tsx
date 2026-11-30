"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The lawn blankets. */
export interface StarlitBlanketRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const StarlitBlanketRow = React.forwardRef<HTMLDivElement, StarlitBlanketRowProps>(
  function StarlitBlanketRow(
    { className, note = 'the twelve lawn blankets air on the rail all day and fold back onto the desk trolley at dusk', ...props },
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
          <p className="text-sm font-medium text-foreground">Lawn blankets</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            twelve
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
          {done ? 'Folded' : 'Mark them folded'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? 'All twelve folded square; the trolley waits by the door.'
            : 'Damp blankets on the lawn mean cold visitors by nine.'}
        </p>
      </div>
    );
  }
);

export default StarlitBlanketRow;
