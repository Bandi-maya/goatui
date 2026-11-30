"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which way the garden faces and when it gets the sun. */
export interface GardenAspectRowProps extends React.HTMLAttributes<HTMLDivElement> {
  facing?: string;
  sunTimes?: string;
  note?: string;
}

export const GardenAspectRow = React.forwardRef<HTMLDivElement, GardenAspectRowProps>(
  function GardenAspectRow(
    {
      className,
      facing = "South-west",
      sunTimes = "sun on the patio from late morning to sunset",
      note = "The apple tree by the shed shades the far corner after four.",
      ...props
    },
    ref
  ) {
    const [saved, setSaved] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Garden aspect</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {facing}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Facing {facing.toLowerCase()}, with {sunTimes}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            saved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {saved ? "Noted for your visit" : "Check the light on my visit"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved
            ? "Noted. A mid-afternoon viewing shows this garden at its best."
            : "Sun times are for mid-summer; winter light sits lower."}
        </p>
      </div>
    );
  }
);

export default GardenAspectRow;
