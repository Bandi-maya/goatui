"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DropOffPickUpTimeRowProps extends Base {
  /** Drop off time text. */
  dropOff: string;
  /** Pick up time text. */
  pickUp: string;
}

/** Drop off and pick up time row. */
export const DropOffPickUpTimeRow = React.forwardRef<HTMLDivElement, DropOffPickUpTimeRowProps>(({ dropOff, pickUp, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">Drop off</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{dropOff}</p>
      </div>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Pick up"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{pickUp}</p>
      </div>
    </div>
  );
});
DropOffPickUpTimeRow.displayName = "DropOffPickUpTimeRow";
