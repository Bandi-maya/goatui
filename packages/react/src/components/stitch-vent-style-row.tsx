"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How the jacket vents at the back. */
export interface StitchVentStyleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  vents?: string[];
  /** Pre-picked vent for demos; null starts unpicked. */
  initialVent?: string | null;
}

export const StitchVentStyleRow = React.forwardRef<HTMLDivElement, StitchVentStyleRowProps>(
  function StitchVentStyleRow(
    {
      className,
      vents = ["Single", "Double", "None"],
      initialVent = "Double",
      ...props
    },
    ref
  ) {
    const [vent, setVent] = React.useState<string | null>(initialVent);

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
          <p className="text-sm font-medium text-foreground">Vents</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            sits right
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The vent decides how the back hangs when you sit or ride.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {vents.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={vent === v}
              onClick={() => setVent(v)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                vent === v ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {v}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {vent !== null
            ? vent + ": " + (vent === "Double" ? "hangs clean when your hands are in your pockets." : vent === "Single" ? "the everyday cut, easy on a bicycle." : "a clean line, best standing.")
            : "Pick a vent; double hangs cleanest, none sits sharpest standing."}
        </p>
      </div>
    );
  }
);

export default StitchVentStyleRow;
