"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WarmupChecklistRowProps extends Base {
  exercise: string;
  minutes?: number;
  done: boolean;
  onDoneChange?: (done: boolean) => void;
}

/** Warm-up exercise row with a checkbox and a Done or To do word. */
export const WarmupChecklistRow = React.forwardRef<HTMLDivElement, WarmupChecklistRowProps>(({ exercise, minutes, done, onDoneChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    {onDoneChange && <input type="checkbox" checked={done} onChange={(e) => onDoneChange(e.target.checked)} aria-label={`${exercise}, done`} className="h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
    <div className="w-0 min-w-0 flex-1">
      <p className={cn("m-0 break-words text-sm font-semibold", done ? "text-muted-foreground" : "text-foreground")}>{label ?? exercise}</p>
      {minutes !== undefined && <p className="m-0 text-xs tabular-nums text-muted-foreground">{minutes} min</p>}
    </div>
    <span className="shrink-0 text-xs font-semibold text-foreground">{done ? "Done" : "To do"}</span>
  </div>
));
WarmupChecklistRow.displayName = "WarmupChecklistRow";
