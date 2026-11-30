"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, pillButton, useControllable } from "../lib/ins-utils";

export interface RenewalReminderBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  policy: string;
  daysLeft: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onRenew?: () => void;
}

/** A renewal reminder that can be dismissed. Under 8 days it is shown as urgent. */
const RenewalReminderBanner = React.forwardRef<HTMLDivElement, RenewalReminderBannerProps>(({ policy, daysLeft, open, defaultOpen = true, onOpenChange, onRenew, className, ...props }, ref) => {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  if (!isOpen) return null;
  const text = daysLeft < 0 ? `${policy} expired ${-daysLeft} day${daysLeft === -1 ? "" : "s"} ago` : daysLeft === 0 ? `${policy} expires today` : `${policy} renews in ${daysLeft} day${daysLeft === 1 ? "" : "s"}`;
  return (
    <div ref={ref} role={daysLeft < 8 ? "alert" : "status"} className={cn("flex w-full max-w-[520px] items-center gap-2 rounded-2xl border bg-card p-3 text-card-foreground", daysLeft < 8 ? "border-warning" : "border-border", className)} {...props}>
      <span className="flex-1 text-sm font-medium">{text}</span>
      {onRenew ? <button type="button" onClick={onRenew} className={cn(pillButton, "bg-primary text-primary-foreground")}>Renew</button> : null}
      <button type="button" aria-label="Dismiss reminder" onClick={() => setOpen(false)} className={cn("grid size-11 place-items-center rounded-full text-muted-foreground", focusRing)}>×</button>
    </div>
  );
});
RenewalReminderBanner.displayName = "RenewalReminderBanner";

export { RenewalReminderBanner };
