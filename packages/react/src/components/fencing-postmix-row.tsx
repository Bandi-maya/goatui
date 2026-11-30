"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The post mix. */
export interface FencingPostmixRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const FencingPostmixRow = React.forwardRef<HTMLDivElement, FencingPostmixRowProps>(
  function FencingPostmixRow(
    { className, note = 'the post mix bags get stacked by the mixer first thing; a display of the yard stock only', ...props },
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
          <p className="text-sm font-medium text-foreground">The post mix</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the pallet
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
          {done ? 'Stacked' : 'Mark it stacked'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? 'Stacked; the pallet stands square by the mixer.'
            : 'A slumped pallet of post mix bursts by lunchtime.'}
        </p>
      </div>
    );
  }
);

export default FencingPostmixRow;
