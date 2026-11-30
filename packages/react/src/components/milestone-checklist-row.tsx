"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface MilestoneChecklistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "title"> {
  title?: string;
  /** Typical age window. */
  window?: string;
  achievedDate?: string;
  achieved?: boolean;
  onToggle?: (achieved: boolean) => void;
}

/** Milestone checklist row: developmental milestone with achieved toggle. */
export const MilestoneChecklistRow = React.forwardRef<HTMLDivElement, MilestoneChecklistRowProps>(function MilestoneChecklistRow(
  { className, title = "Pulls to stand", window = "9-12 months", achievedDate, achieved = false, onToggle, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <button
        type="button"
        role="checkbox"
        aria-checked={achieved}
        aria-label={achieved ? `Mark ${title} as not achieved` : `Mark ${title} as achieved`}
        onClick={() => onToggle?.(!achieved)}
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ease-out motion-reduce:transition-none",
          achieved ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background",
          FOCUS_RING
        )}
      >
        {achieved && <TickIcon size={11} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm", achieved ? "text-muted-foreground line-through" : "text-foreground")}>{title}</p>
        <p className="break-words text-xs text-muted-foreground">{window}</p>
      </div>
      <span className="shrink-0 text-xs text-muted-foreground">{achieved ? achievedDate ?? "Done" : "Not yet"}</span>
    </div>
  );
});
