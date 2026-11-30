"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which lapel the jacket wears. */
export interface StitchLapelStyleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  lapels?: string[];
  /** Pre-picked lapel for demos; null starts unpicked. */
  initialLapel?: string | null;
}

export const StitchLapelStyleRow = React.forwardRef<HTMLDivElement, StitchLapelStyleRowProps>(
  function StitchLapelStyleRow(
    {
      className,
      lapels = ["Notch", "Peak", "Shawl"],
      initialLapel = "Notch",
      ...props
    },
    ref
  ) {
    const [lapel, setLapel] = React.useState<string | null>(initialLapel);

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
          <p className="text-sm font-medium text-foreground">Lapels</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            padded by hand
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Pad-stitched so the roll sits where it should, whichever you pick.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {lapels.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lapel === l}
              onClick={() => setLapel(l)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                lapel === l ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {l}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {lapel !== null
            ? lapel + ": the roll is set by hand, not pressed flat."
            : "Pick a lapel; notch for every day, peak for presence, shawl for evening."}
        </p>
      </div>
    );
  }
);

export default StitchLapelStyleRow;
