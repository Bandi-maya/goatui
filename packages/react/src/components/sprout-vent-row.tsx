"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The roof vent on warm days. */
export interface SproutVentRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const SproutVentRow = React.forwardRef<HTMLDivElement, SproutVentRowProps>(
  function SproutVentRow(
    { className, note = "open a hand's width by nine, closed again before dusk", ...props },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The roof vent</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            warm days
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            open ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {open ? "Open for the day" : "Open the vent"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "Air moving; the seedlings grow stocky, not drawn."
            : "A closed glasshouse cooks the trays by eleven."}
        </p>
      </div>
    );
  }
);

export default SproutVentRow;
