"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SetBuildStrikeTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  build?: string;
  strike?: string;
  state?: "waiting" | "built" | "struck";
}

/** Set build and strike time row: the build and strike times and whether the set is waiting, built or struck. */
export const SetBuildStrikeTimeRow = React.forwardRef<HTMLDivElement, SetBuildStrikeTimeRowProps>(function SetBuildStrikeTimeRow(
  { className, build = "Build 8:30 AM to 10:00 AM", strike = "Strike 5:00 PM to 6:00 PM", state = "waiting", ...props }, ref
) {
  const labels = { waiting: "Waiting", built: "Built", struck: "Struck" } as const;
  const tone = { waiting: "border-border bg-muted text-muted-foreground", built: "border-primary/40 bg-primary/10 text-primary", struck: "border-success/40 bg-success/10 text-success" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{build}</p>
        <p className="break-words text-sm font-medium text-foreground">{strike}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[state])}>{labels[state]}</span>
    </div>
  );
});
