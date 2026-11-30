"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface InstructorAvailabilityRowProps extends Base {
  instructor: string;
  /** Next free slot text, for example "Tue 4:00 pm". */
  nextFree?: string;
  status: "available" | "limited" | "full";
}

/** Instructor availability row. Says Available, Few slots left or Fully booked. */
export const InstructorAvailabilityRow = React.forwardRef<HTMLDivElement, InstructorAvailabilityRowProps>(({ instructor, nextFree, status, className, label, ...props }, ref) => {
  const names = { available: "Available", limited: "Few slots left", full: "Fully booked" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? instructor}</p>
        {nextFree && status !== "full" && <p className="m-0 text-xs tabular-nums text-muted-foreground">Next free {nextFree}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "available" ? "bg-success/15" : status === "limited" ? "bg-warning/20" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
InstructorAvailabilityRow.displayName = "InstructorAvailabilityRow";
