"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Every tray gets a stick: variety and date. */
export interface SproutLabelRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const SproutLabelRow = React.forwardRef<HTMLDivElement, SproutLabelRowProps>(
  function SproutLabelRow(
    { className, note = "pencil survives the sun where ink fades", ...props },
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
          <p className="text-sm font-medium text-foreground">Labels</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            pencil, not pen
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Variety and date on every stick; {note}.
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
          {done ? "Trays labelled" : "Mark them labelled"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? "Every tray named and dated; May-you thanks March-you."
            : "The unlabelled tray is always the one you wanted."}
        </p>
      </div>
    );
  }
);

export default SproutLabelRow;
