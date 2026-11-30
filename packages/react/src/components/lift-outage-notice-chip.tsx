"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LiftOutageNoticeChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  lift?: string;
  backBy?: string;
  restored?: boolean;
}

/** Lift outage notice chip: which building lift is out of service and when it is due back. */
export const LiftOutageNoticeChip = React.forwardRef<HTMLSpanElement, LiftOutageNoticeChipProps>(function LiftOutageNoticeChip(
  { className, lift = "Lift B", backBy = "back by Tue 2 Dec", restored = false, ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", restored ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive", className)} {...props}>
      <span className="font-semibold">{restored ? `${lift} back in service` : `${lift} out of service`}</span>
      {restored ? null : <span className="break-words tabular-nums opacity-80">{backBy}</span>}
    </span>
  );
});
