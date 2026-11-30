"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The hangar doors. */
export interface GliderclubHangarRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const GliderclubHangarRow = React.forwardRef<HTMLDivElement, GliderclubHangarRowProps>(
  function GliderclubHangarRow(
    { className, note = 'the hangar doors get rolled back before the first glider comes out', ...props },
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
          <p className="text-sm font-medium text-foreground">The hangar doors</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            first job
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
          {done ? 'Rolled back' : 'Mark them rolled back'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? 'Rolled back; the morning light reaches the back row.'
            : 'A shut hangar queues the whole morning.'}
        </p>
      </div>
    );
  }
);

export default GliderclubHangarRow;
