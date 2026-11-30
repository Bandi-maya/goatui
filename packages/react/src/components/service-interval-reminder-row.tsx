"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ServiceIntervalReminderRowProps extends Base {
  /** Next service due text. */
  nextDue: string;
  /** Interval text, for example "Every 12 months". */
  interval: string;
  reminderOn: boolean;
}

/** Service interval reminder row. Says Reminder on or Reminder off. */
export const ServiceIntervalReminderRow = React.forwardRef<HTMLDivElement, ServiceIntervalReminderRowProps>(({ nextDue, interval, reminderOn, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? `Next service ${nextDue}`}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{interval}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", reminderOn ? "bg-success/15" : "bg-muted")}>{reminderOn ? "Reminder on" : "Reminder off"}</span>
    </div>
  );
});
ServiceIntervalReminderRow.displayName = "ServiceIntervalReminderRow";
