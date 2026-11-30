"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Laying the base coat. */
export interface LacquerBaseCoatRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const LacquerBaseCoatRow = React.forwardRef<HTMLDivElement, LacquerBaseCoatRowProps>(
  function LacquerBaseCoatRow(
    { className, note = 'the base coat grips the colour and keeps yellow off the nail', ...props },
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
          <p className="text-sm font-medium text-foreground">Base coat</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            the anchor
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
          {done ? 'Base on' : 'Mark it on'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? 'Tacky and even, cuticle line clean on all ten.'
            : 'Colour on a bare nail stains; the base earns its keep.'}
        </p>
      </div>
    );
  }
);

export default LacquerBaseCoatRow;
