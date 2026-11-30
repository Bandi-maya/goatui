"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FastingReminderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  procedure?: string;
  procedureTime?: string;
  foodCutoff?: string;
  waterCutoff?: string;
  fastingStarted?: boolean;
}

/** Fasting reminder row: food and water cutoffs before sedation. */
export const FastingReminderRow = React.forwardRef<HTMLDivElement, FastingReminderRowProps>(function FastingReminderRow(
  {
    className,
    procedure = "Sedation for wisdom tooth extraction",
    procedureTime = "Tomorrow, 10:30",
    foodCutoff = "no food after 06:30",
    waterCutoff = "small sips of water until 08:30",
    fastingStarted = false,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start gap-2.5 rounded-lg border border-warning/40 bg-warning/10 px-3 py-2.5", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{procedure}</p>
        <p className="break-words text-xs text-muted-foreground">{procedureTime}</p>
        <p className="mt-1 break-words text-xs text-foreground">
          {foodCutoff} · {waterCutoff}
        </p>
      </div>
      <span className={cn("mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", fastingStarted ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary")}>
        {fastingStarted ? "Fasting now" : "Starts tonight"}
      </span>
    </div>
  );
});
