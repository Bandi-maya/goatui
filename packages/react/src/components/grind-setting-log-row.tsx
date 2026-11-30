"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GrindSettingLogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  bean?: string;
  setting?: number;
  doseG?: number;
  time?: string;
}

/** Grind setting log row: the grinder dial setting and dose used for a bean at a time. */
export const GrindSettingLogRow = React.forwardRef<HTMLDivElement, GrindSettingLogRowProps>(function GrindSettingLogRow(
  { className, bean = "House blend, Chikmagalur", setting = 14, doseG = 18, time = "7:10 AM", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{bean}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{time} · {doseG} g dose</p>
      </div>
      <span className="shrink-0 rounded-md border border-border bg-muted px-2 py-1 text-sm font-bold tabular-nums text-foreground">{setting}</span>
    </div>
  );
});
