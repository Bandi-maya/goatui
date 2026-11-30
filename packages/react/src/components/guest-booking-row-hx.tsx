"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GuestBookingRowPropsHx extends Base {
  guest: string;
  /** Topic text. */
  topic?: string;
  status: "invited" | "confirmed" | "declined";
  onConfirm?: () => void;
}

/** Guest booking row. Says Invited, Confirmed or Declined. */
export const GuestBookingRowHx = React.forwardRef<HTMLDivElement, GuestBookingRowPropsHx>(({ guest, topic, status, onConfirm, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? guest}</p>
        {topic && <p className="m-0 break-words text-xs text-muted-foreground">{topic}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "confirmed" ? "bg-success/15" : status === "invited" ? "bg-warning/20" : "bg-muted")}>{status === "confirmed" ? "Confirmed" : status === "invited" ? "Invited" : "Declined"}</span>
      {onConfirm && status === "invited" && <button type="button" onClick={onConfirm} aria-label={`Mark ${guest} confirmed`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Confirm</button>}
    </div>
  );
});
GuestBookingRowHx.displayName = "GuestBookingRowHx";
