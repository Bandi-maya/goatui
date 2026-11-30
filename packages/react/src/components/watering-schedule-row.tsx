"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WateringScheduleRowProps extends Base {
  plant: string;
  /** Droplets per watering, 1 to 3. */
  amount: 1 | 2 | 3;
  /** Next watering, text passed in, for example "Tomorrow". */
  next: string;
  overdue?: boolean;
  onWatered?: () => void;
}

/** Plant with a next-watering time and 1 to 3 droplets for how much. The amount is also written in words. */
export const WateringScheduleRow = React.forwardRef<HTMLDivElement, WateringScheduleRowProps>(({ plant, amount, next, overdue, onWatered, className, label, ...props }, ref) => {
  const words = ["Light", "Moderate", "Deep"][amount - 1];
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? plant}</p><p className={cn("m-0 truncate text-xs", overdue ? "font-semibold text-destructive" : "text-muted-foreground")}>{overdue ? "Overdue: " : ""}{next}</p></div>
      <span className="flex shrink-0 items-center gap-0.5" role="img" aria-label={`${words} watering, ${amount} of 3`}>
        {[1, 2, 3].map((i) => <svg key={i} viewBox="0 0 24 24" width="14" height="14" aria-hidden className={i <= amount ? "fill-primary" : "fill-muted-foreground opacity-40"}><path d="M12 3s6 6.4 6 10.5a6 6 0 0 1-12 0C6 9.4 12 3 12 3z" /></svg>)}
        <span className="ml-1 text-xs font-medium text-muted-foreground">{words}</span>
      </span>
      {onWatered && <button type="button" onClick={onWatered} aria-label={`Mark ${plant} watered`} className="h-8 shrink-0 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Watered</button>}
    </div>
  );
});
WateringScheduleRow.displayName = "WateringScheduleRow";
