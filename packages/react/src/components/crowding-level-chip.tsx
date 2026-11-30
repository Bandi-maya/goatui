"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How full the next bus is before you bother running for it. */
export interface CrowdingLevelChipProps
  extends React.HTMLAttributes<HTMLDivElement> {
  routeLabel?: string;
  level?: string;
}

export const CrowdingLevelChip = React.forwardRef<HTMLDivElement, CrowdingLevelChipProps>(
  function CrowdingLevelChip(
    {
      className,
      routeLabel = "Bus 24",
      level = "standing",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const tone = level === "seats free" ? "success" : level === "full" ? "destructive" : "warning";

    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            tone === "success" && "bg-success/15 text-success",
            tone === "warning" && "bg-warning/15 text-warning",
            tone === "destructive" && "bg-destructive/15 text-destructive"
          )}
        >
          {routeLabel}: {level}
        </button>
        {open && (
          <p role="status" aria-live="polite" className="mt-1.5 max-w-56 text-xs text-muted-foreground">
            {tone === "success"
              ? "Sit anywhere. The one behind is just as quiet."
              : tone === "destructive"
                ? "Full. The next one is 4 minutes back and emptier."
                : "Standing room. Usually thins out after Sample Road."}
          </p>
        )}
      </div>
    );
  }
);

export default CrowdingLevelChip;
