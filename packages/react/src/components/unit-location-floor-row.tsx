"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface UnitLocationFloorRowProps extends Base {
  /** Unit name, for example "Unit B12". */
  unit: string;
  /** Floor and building text. */
  location: string;
  /** True when a lift is available. */
  hasLift?: boolean;
}

/** Unit location row. Says Lift access or Stairs only. */
export const UnitLocationFloorRow = React.forwardRef<HTMLDivElement, UnitLocationFloorRowProps>(({ unit, location, hasLift, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? unit}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{location}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", hasLift ? "bg-success/15" : "bg-muted")}>{hasLift ? "Lift access" : "Stairs only"}</span>
    </div>
  );
});
UnitLocationFloorRow.displayName = "UnitLocationFloorRow";
