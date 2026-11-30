"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LateCheckoutRequestRowProps extends Base {
  /** Requested time text. */
  time: string;
  state: "none" | "requested" | "approved" | "declined";
  onRequest?: () => void;
}

/** Late checkout row. Shows a Request button, or says Requested, Approved or Declined. */
export const LateCheckoutRequestRow = React.forwardRef<HTMLDivElement, LateCheckoutRequestRowProps>(({ time, state, onRequest, className, label, ...props }, ref) => {
  const names = { requested: "Requested", approved: "Approved", declined: "Declined" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Late checkout"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{time}</p>
      </div>
      {state === "none" ? <button type="button" onClick={onRequest} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Request</button> : <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", state === "approved" ? "bg-success/15" : state === "requested" ? "bg-warning/20" : "bg-muted")}>{names[state]}</span>}
    </div>
  );
});
LateCheckoutRequestRow.displayName = "LateCheckoutRequestRow";
