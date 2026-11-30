"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Hand your chord chart to the house band by half seven. */
export interface MicChordChartRowProps extends React.HTMLAttributes<HTMLDivElement> {
  deadline?: string;
  band?: string;
  note?: string;
}

export const MicChordChartRow = React.forwardRef<HTMLDivElement, MicChordChartRowProps>(
  function MicChordChartRow(
    {
      className,
      deadline = "half seven",
      band = "the house band",
      note = "scruffy biro is fine, as long as the changes are in the right order",
      ...props
    },
    ref
  ) {
    const [bringing, setBringing] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Chord charts</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            by {deadline}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Playing with {band}? Hand your chart in by {deadline}: {note}.
        </p>
        <button
          type="button"
          aria-pressed={bringing}
          onClick={() => setBringing((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            bringing ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {bringing ? "Charts noted" : "I'll bring charts"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {bringing
            ? "Good. Leave them on the music stand by the amp when you arrive."
            : "No chart, no backing. Them's the rules, kindly enforced."}
        </p>
      </div>
    );
  }
);

export default MicChordChartRow;
