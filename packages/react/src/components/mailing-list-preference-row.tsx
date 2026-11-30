"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MailingListPreferenceRowProps extends Base {
  subscribed: boolean;
  onSubscribedChange?: (subscribed: boolean) => void;
}

/** Mailing list preference row. A switch that says On or Off. */
export const MailingListPreferenceRow = React.forwardRef<HTMLDivElement, MailingListPreferenceRowProps>(({ subscribed, onSubscribedChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Exhibition news by email"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{subscribed ? "On" : "Off"}</p>
      </div>
      <button type="button" role="switch" aria-checked={subscribed} aria-label={label ?? "Exhibition news by email"} onClick={() => onSubscribedChange?.(!subscribed)} className={cn("relative box-border h-6 w-11 shrink-0 appearance-none rounded-full border border-border p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", subscribed ? "bg-primary" : "bg-muted")}><span className={cn("absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-card shadow-sm transition-transform motion-reduce:transition-none", subscribed && "translate-x-5")} /></button>
    </div>
  );
});
MailingListPreferenceRow.displayName = "MailingListPreferenceRow";
