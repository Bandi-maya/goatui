"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What to expect when you come to view. */
export interface ViewingEtiquetteRowProps extends React.HTMLAttributes<HTMLDivElement> {
  points?: string[];
}

const DEFAULT_POINTS = [
  "Shoes off or covers on upstairs, please",
  "Photos are welcome",
  "Open any cupboard you like",
  "Two adults per booking keeps rooms comfortable",
];

export const ViewingEtiquetteRow = React.forwardRef<HTMLDivElement, ViewingEtiquetteRowProps>(
  function ViewingEtiquetteRow({ className, points = DEFAULT_POINTS, ...props }, ref) {
    const [checked, setChecked] = React.useState(0);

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
          <p className="text-sm font-medium text-foreground">Viewing house rules</p>
          <span className="text-xs tabular-nums text-muted-foreground">
            {checked}/{points.length} read
          </span>
        </div>
        <div className="mt-2 space-y-1.5">
          {points.map((point, i) => {
            const on = checked > i;
            return (
              <button
                key={point}
                type="button"
                aria-pressed={on}
                onClick={() => setChecked(on ? i : i + 1)}
                className={cn(
                  "w-full rounded-md px-3 py-1.5 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                  on ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
                )}
              >
                {point}
              </button>
            );
          })}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checked === points.length
            ? "All read. The sellers will be out, so take your time."
            : "Tap each one to tick it off before you come."}
        </p>
      </div>
    );
  }
);

export default ViewingEtiquetteRow;
