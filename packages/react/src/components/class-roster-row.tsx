"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ClassRosterRowProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  name: string;
  rollNumber: string;
  guardian?: string;
  /** Attendance rate 0 to 100. */
  attendance?: number;
  /** Flag for needs-attention, shown with text. */
  flagged?: boolean;
  selected?: boolean;
  onSelect?: () => void;
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
}

/** Student row for a class list with roll number, guardian and attendance rate. */
export const ClassRosterRow = React.forwardRef<HTMLDivElement, ClassRosterRowProps>(({ name, rollNumber, guardian, attendance, flagged, selected, onSelect, className, label, ...props }, ref) => (
  <div ref={ref} role="listitem" aria-label={label ?? `${name}, roll ${rollNumber}`} className={cn("box-border w-full max-w-md", className)} {...props}>
    <button type="button" aria-pressed={selected} onClick={onSelect} className={cn("box-border flex w-full appearance-none items-center gap-3 rounded-xl border bg-card px-3 py-2.5 text-left transition-[border-color,transform] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", selected ? "border-primary" : "border-border")}>
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">{initials(name)}</span>
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="truncate text-sm font-medium text-foreground">{name}</span>
        <span className="truncate text-xs text-muted-foreground">Roll {rollNumber}{guardian ? `, ${guardian}` : ""}</span>
      </span>
      {flagged && <span className="shrink-0 rounded-full bg-warning/15 px-2 py-0.5 text-[11px] font-semibold text-foreground">Needs attention</span>}
      {attendance !== undefined && <span className={cn("w-10 shrink-0 text-right text-xs font-semibold tabular-nums", attendance < 75 ? "text-destructive" : "text-foreground")}>{Math.round(attendance)}%<span className="sr-only"> attendance</span></span>}
    </button>
  </div>
));
ClassRosterRow.displayName = "ClassRosterRow";
