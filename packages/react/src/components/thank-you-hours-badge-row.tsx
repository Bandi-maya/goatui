"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ThankYouHoursBadgeRowProps extends Base {
  name: string;
  /** Hours given. */
  hours: number;
  /** Badge text, for example "50 hour club". Shown only when set. */
  milestone?: string;
}

/** Thank-you row with hours given and an optional milestone badge. */
export const ThankYouHoursBadgeRow = React.forwardRef<HTMLDivElement, ThankYouHoursBadgeRowProps>(({ name, hours, milestone, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? `Thank you, ${name}`}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{hours} {hours === 1 ? "hour" : "hours"} given</p>
      </div>
      {milestone && <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-primary/10">{milestone}</span>}
    </div>
  );
});
ThankYouHoursBadgeRow.displayName = "ThankYouHoursBadgeRow";
