"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LateArrivalNoticeRowProps extends Base {
  name: string;
  /** Minutes late. */
  minutes: number;
  onDismiss?: () => void;
}

/** Notice that a player is running late. Read out as a status. */
export const LateArrivalNoticeRow = React.forwardRef<HTMLDivElement, LateArrivalNoticeRowProps>(({ name, minutes, onDismiss, className, label, ...props }, ref) => (
  <div ref={ref} role="status" className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <span className="w-0 min-w-0 flex-1 text-sm text-foreground"><span className="font-semibold">{label ?? name}</span> is running about {minutes} {minutes === 1 ? "minute" : "minutes"} late</span>
    {onDismiss && <button type="button" onClick={onDismiss} aria-label={`Dismiss notice for ${name}`} className="grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00d7"}</button>}
  </div>
));
LateArrivalNoticeRow.displayName = "LateArrivalNoticeRow";
