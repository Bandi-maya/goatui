"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The morning damping off check. */
export interface SproutDampingOffRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const SproutDampingOffRow = React.forwardRef<HTMLDivElement, SproutDampingOffRowProps>(
  function SproutDampingOffRow(
    { className, note = "stems pinched at the soil line keel over overnight", ...props },
    ref
  ) {
    const [checked, setChecked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Damping off check</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            every morning
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={checked}
          onClick={() => setChecked((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            checked ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {checked ? "Checked today" : "Mark it checked"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checked
            ? "No collapsed stems; air moving and water from below keep it that way."
            : "Look for stems pinched at the soil line; lift any suspect tray out."}
        </p>
      </div>
    );
  }
);

export default SproutDampingOffRow;
