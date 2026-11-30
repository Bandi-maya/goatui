"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SafetyGearChecklistRowProps extends Base {
  /** Gear name, for example "Safety glasses". */
  gear: string;
  worn: boolean;
  onWornChange?: (worn: boolean) => void;
  /** Why it matters for this job. */
  reason?: string;
}

/** Safety gear row. Says On or Not on, so a skipped item is easy to see. */
export const SafetyGearChecklistRow = React.forwardRef<HTMLDivElement, SafetyGearChecklistRowProps>(({ gear, worn, onWornChange, reason, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    {onWornChange && <input type="checkbox" checked={worn} onChange={(e) => onWornChange(e.target.checked)} aria-label={`${gear}, on`} className="h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? gear}</p>
      {reason && <p className="m-0 break-words text-xs text-muted-foreground">{reason}</p>}
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", worn ? "bg-success/15" : "bg-warning/20")}>{worn ? "On" : "Not on"}</span>
  </div>
));
SafetyGearChecklistRow.displayName = "SafetyGearChecklistRow";
