"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How the pockets are built. */
export interface StitchPocketStyleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  pockets?: string[];
  /** Pre-picked pocket for demos; null starts unpicked. */
  initialPocket?: string | null;
}

export const StitchPocketStyleRow = React.forwardRef<HTMLDivElement, StitchPocketStyleRowProps>(
  function StitchPocketStyleRow(
    {
      className,
      pockets = ["Jetted", "Flap", "Patch"],
      initialPocket = "Flap",
      ...props
    },
    ref
  ) {
    const [pocket, setPocket] = React.useState<string | null>(initialPocket);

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
          <p className="text-sm font-medium text-foreground">Pockets</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            lined for wear
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Every pocket lined where keys and coins rub, whichever style.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pockets.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={pocket === p}
              onClick={() => setPocket(p)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                pocket === p ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {p}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {pocket !== null
            ? pocket + ": " + (pocket === "Jetted" ? "a slit of a pocket, the clean front." : pocket === "Flap" ? "tuck the flaps in and it reads as jetted." : "sewn on top, the casual look.")
            : "Pick a pocket; flaps tuck in if you change your mind."}
        </p>
      </div>
    );
  }
);

export default StitchPocketStyleRow;
