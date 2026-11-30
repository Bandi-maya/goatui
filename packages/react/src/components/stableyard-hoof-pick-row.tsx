"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The hoof picks. */
export interface StableyardHoofPickRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const StableyardHoofPickRow = React.forwardRef<HTMLDivElement, StableyardHoofPickRowProps>(
  function StableyardHoofPickRow(
    { className, note = 'the hoof picks hang on the hook by the gate; every rider picks out hooves before and after riding', ...props },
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
          <p className="text-sm font-medium text-foreground">The hoof picks</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the hook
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
          {done ? 'Hung' : 'Mark them hung'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? 'Hung; every rider finds a pick without hunting.'
            : 'A missing pick is stones in hooves all morning.'}
        </p>
      </div>
    );
  }
);

export default StableyardHoofPickRow;
