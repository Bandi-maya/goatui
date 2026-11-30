"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ServiceReminderChannelRowProps extends Base {
  value: "sms" | "email" | "none";
  onValueChange?: (value: "sms" | "email" | "none") => void;
}

/** Reminder channel choice. Radio buttons: Text, Email or None. */
export const ServiceReminderChannelRow = React.forwardRef<HTMLDivElement, ServiceReminderChannelRowProps>(({ value, onValueChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Reminder channel"} className={cn("box-border flex w-full max-w-md gap-2", className)} {...props}>
      {([["sms", "Text"], ["email", "Email"], ["none", "None"]] as const).map(([k, name]) => <button key={k} type="button" role="radio" aria-checked={value === k} onClick={() => onValueChange?.(k)} className={cn("box-border h-10 w-0 min-w-0 flex-1 appearance-none rounded-xl border px-2 text-sm font-semibold text-foreground active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === k ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted")}>{name}</button>)}
    </div>
  );
});
ServiceReminderChannelRow.displayName = "ServiceReminderChannelRow";
