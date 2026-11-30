"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The snow globes. */
export interface WeatherstationSnowglobeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const WeatherstationSnowglobeRow = React.forwardRef<HTMLDivElement, WeatherstationSnowglobeRowProps>(
  function WeatherstationSnowglobeRow(
    {
      className,
      options = ["The dome one","The igloo one","The valley one"],
      initialOption = "The dome one",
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
          <p className="text-sm font-medium text-foreground">The snow globes</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the cabinet
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The snow globes line the cabinet; the desk sells the one with today's sky.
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
            ? option + ": " + (({ "The dome one":"the favourite; shake it for a blizzard.","The igloo one":"the funny one; tiny penguin inside.","The valley one":"the quiet one; snow on the steeple." } as Record<string, string>)[option] ?? "")
            : 'Pick the globe; the shelf label goes with it.'}
        </p>
      </div>
    );
  }
);

export default WeatherstationSnowglobeRow;
