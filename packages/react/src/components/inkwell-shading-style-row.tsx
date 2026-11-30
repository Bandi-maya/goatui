"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How the shading goes in. */
export interface InkwellShadingStyleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const InkwellShadingStyleRow = React.forwardRef<HTMLDivElement, InkwellShadingStyleRowProps>(
  function InkwellShadingStyleRow(
    {
      className,
      options = ["Whip","Stipple","Smooth"],
      initialOption = "Whip",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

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
          <p className="text-sm font-medium text-foreground">Shading</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            tone, not line
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Shading is where a flat drawing turns into something with weight.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (option === "Whip" ? "quick flicks out of the line; a soft, peppered fade." : 
              option === "Stipple" ? "dot by dot; slow, and worth it on the mandala by the door." :
              "even passes, grey washed to silk; the portrait work needs it.")
            : "Pick a style; the grey wash cups are lined up."}
        </p>
      </div>
    );
  }
);

export default InkwellShadingStyleRow;
