"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface FollowUpNudgeChipProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Days since you sent it without a reply. */
  days: number;
  onFollowUp?: () => void;
  onDismiss?: () => void;
}

/** Nudge chip for a sent message with no reply: says how long and offers a follow up. */
export const FollowUpNudgeChip = React.forwardRef<HTMLDivElement, FollowUpNudgeChipProps>(({ days, onFollowUp, onDismiss, className, label, ...props }, ref) => (
  <div ref={ref} role="status" className={cn("box-border inline-flex min-h-8 items-center gap-2 rounded-full bg-warning/15 py-0.5 pl-3 pr-1 text-xs font-medium text-foreground", className)} {...props}>
    <span className="tabular-nums">{label ?? "No reply in"} {days} {days === 1 ? "day" : "days"}</span>
    {onFollowUp && <button type="button" onClick={onFollowUp} className="h-7 appearance-none rounded-full border-0 bg-foreground px-3 text-xs font-semibold text-background transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Follow up</button>}
    {onDismiss && <button type="button" onClick={onDismiss} aria-label="Dismiss" className="grid h-7 w-7 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00D7"}</button>}
  </div>
));
FollowUpNudgeChip.displayName = "FollowUpNudgeChip";
