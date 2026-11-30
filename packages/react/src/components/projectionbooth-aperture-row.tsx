"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The aperture plates. */
export interface ProjectionboothApertureRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const ProjectionboothApertureRow = React.forwardRef<HTMLDivElement, ProjectionboothApertureRowProps>(
  function ProjectionboothApertureRow(
    {
      className,
      options = ["The flat","The scope","The academy"],
      initialOption = "The flat",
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
          <p className="text-sm font-medium text-foreground">The aperture plates</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the gate
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The aperture plates frame the picture in the gate; the desk picks the plate for tonight's print.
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
            ? option + ": " + (({ "The flat":"the everyday plate; most modern prints want it.","The scope":"the wide one; the masking tabs come in to meet it.","The academy":"the old square one; for the sunday classics." } as Record<string, string>)[option] ?? "")
            : 'Pick the plate for tonight; the print is in the rack.'}
        </p>
      </div>
    );
  }
);

export default ProjectionboothApertureRow;
