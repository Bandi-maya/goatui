"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The leaders. */
export interface ProjectionboothLeaderRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const ProjectionboothLeaderRow = React.forwardRef<HTMLDivElement, ProjectionboothLeaderRowProps>(
  function ProjectionboothLeaderRow(
    {
      className,
      options = ["The countdown","The coming-soon snipe","The birthday snipe"],
      initialOption = "The countdown",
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
          <p className="text-sm font-medium text-foreground">The leaders</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            spliced on front
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The leaders go on the front of every show; the desk picks which one gets spliced on tonight.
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
            ? option + ": " + (({ "The countdown":"the academy leader; ten seconds of calm before the feature.","The coming-soon snipe":"next month's treat; spliced on at the manager's say-so.","The birthday snipe":"for the party bookings; a name in lights before the film." } as Record<string, string>)[option] ?? "")
            : "Pick the leader for tonight's show; the splicer is clean."}
        </p>
      </div>
    );
  }
);

export default ProjectionboothLeaderRow;
