"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WrenchWheelAndTyreSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  size?: string;
  note?: string;
  verified?: boolean;
}

/** Wrench wheel and tyre size row: the wheel and tyre size on the bike and whether it is verified. */
export const WrenchWheelAndTyreSizeRow = React.forwardRef<HTMLDivElement, WrenchWheelAndTyreSizeRowProps>(function WrenchWheelAndTyreSizeRow(
  { className, size = "700c wheels, 35 mm tyres", note = "Read from the tyre wall", verified = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{size}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", verified ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{verified ? "Verified" : "Not verified"}</span>
    </div>
  );
});
