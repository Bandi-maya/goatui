"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ExpediterPassRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  orderNumber?: string;
  table?: string;
  dishes?: string[];
  readySinceMinutes?: number;
  onRun?: () => void;
}

/** Expediter pass row: finished dishes waiting for a runner, per order. */
export const ExpediterPassRow = React.forwardRef<HTMLDivElement, ExpediterPassRowProps>(function ExpediterPassRow(
  {
    className,
    orderNumber = "#4128",
    table = "T12",
    dishes = ["Trout almondine", "Charred greens", "Frites"],
    readySinceMinutes = 4,
    onRun,
    ...props
  },
  ref
) {
  const aging = readySinceMinutes >= 5;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground">
          {orderNumber} <span className="font-normal text-muted-foreground">· {table}</span>
          <span className={cn("ml-2 text-xs tabular-nums", aging ? "text-destructive" : "text-muted-foreground")}>up {readySinceMinutes} min</span>
        </p>
        <p className="break-words text-xs text-muted-foreground">{dishes.join(" · ")}</p>
      </div>
      <button
        type="button"
        onClick={onRun}
        className={cn("shrink-0 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success hover:bg-success/15", FOCUS_RING)}
      >
        Run it
      </button>
    </div>
  );
});
