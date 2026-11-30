"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type NoiseComplaintStatus = "open" | "warned" | "resolved";

export interface NoiseComplaintLogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  unit?: string;
  time?: string;
  detail?: string;
  status?: NoiseComplaintStatus;
}

const TONE: Record<NoiseComplaintStatus, string> = {
  open: "border-destructive/40 bg-destructive/10 text-destructive",
  warned: "border-warning/40 bg-warning/10 text-warning",
  resolved: "border-success/40 bg-success/10 text-success",
};

/** Noise complaint log row: a complaint about a unit with time, detail and handling status. */
export const NoiseComplaintLogRow = React.forwardRef<HTMLDivElement, NoiseComplaintLogRowProps>(function NoiseComplaintLogRow(
  { className, unit = "Flat 7C", time = "Sat 11:40 PM", detail = "Loud music after quiet hours", status = "open", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{unit} · {detail}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{time}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium capitalize", TONE[status])}>{status}</span>
    </div>
  );
});
