"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The same flavours as a tower of cupcakes. */
export interface CakeCupcakeTowerRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const CakeCupcakeTowerRow = React.forwardRef<HTMLDivElement, CakeCupcakeTowerRowProps>(
  function CakeCupcakeTowerRow(
    {
      className,
      note = "skip the slicing: the same flavours as a tower of cupcakes, one per guest",
      ...props
    },
    ref
  ) {
    const [cupcakes, setCupcakes] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The cupcake tower</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            no slicing
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={cupcakes}
          onClick={() => setCupcakes((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            cupcakes ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {cupcakes ? "Cupcake tower it is" : "Make it cupcakes"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {cupcakes
            ? "Cupcakes ordered; the top still gets a small cutting cake for the moment."
            : "No knife, no plates, no queue at the table."}
        </p>
      </div>
    );
  }
);

export default CakeCupcakeTowerRow;
