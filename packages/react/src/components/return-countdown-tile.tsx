"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReturnCountdownTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Due back time text, for example 16:30. */
  dueBack: string;
  /** Minutes left. Negative is late. Supplied by the parent. */
  minutesLeft: number;
  /** Minutes left at or under which it warns. */
  warnAt?: number;
  /** Label, for example Boats due back. */
  label?: string;
}

/** A return time countdown tile. The minutes left in large type with a state in words (42 min left, Late by 12 min) and the due time, framed with the success, warning or destructive tokens. The clock comes from the parent, the tile does not tick. */
const ReturnCountdownTile = React.forwardRef<HTMLDivElement, ReturnCountdownTileProps>(({ dueBack, minutesLeft, warnAt = 15, label = "Due back", className, ...props }, ref) => {
  const late = minutesLeft < 0, soon = !late && minutesLeft <= warnAt;
  const n = late ? -minutesLeft : minutesLeft;
  return (
    <div ref={ref} role="status" className={cn("w-full max-w-xs rounded-md border-2 bg-card p-3", late ? "border-destructive" : soon ? "border-warning" : "border-success", className)} {...props}>
      <p className="text-xs text-muted-foreground">{label} by {dueBack}</p>
      <p className="mt-0.5 text-3xl font-semibold leading-none text-foreground">{n}<span className="ml-1 text-sm font-semibold">min</span></p>
      <p className="mt-1 text-xs font-semibold text-foreground">{late ? `Late by ${n} min` : minutesLeft === 0 ? "Due now" : `${n} min left`}</p>
    </div>
  );
});
ReturnCountdownTile.displayName = "ReturnCountdownTile";

export { ReturnCountdownTile };
