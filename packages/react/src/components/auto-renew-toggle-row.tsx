"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface AutoRenewToggleRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Renewal date text, for example "Jan 3, 2027". */
  renewsOn?: string;
  /** Price text for the renewal, for example "$14.00". */
  renewalAmount?: string;
}

/** Switch row for auto renew. The helper line says what happens in each state. */
export const AutoRenewToggleRow = React.forwardRef<HTMLDivElement, AutoRenewToggleRowProps>(({ checked, onCheckedChange, renewsOn, renewalAmount, className, label, ...props }, ref) => {
  const id = React.useId();
  const help = checked ? `Renews${renewsOn ? ` on ${renewsOn}` : ""}${renewalAmount ? ` for ${renewalAmount}` : ""}` : `Ends${renewsOn ? ` on ${renewsOn}` : ""}. You will not be charged again.`;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="grid min-w-0"><span id={id} className="text-sm font-semibold text-foreground">{label ?? "Auto-renew"}</span><span role="status" className="text-xs text-muted-foreground">{help}</span></div>
      <button type="button" role="switch" aria-checked={checked} aria-labelledby={id} onClick={() => onCheckedChange(!checked)} className={cn("relative h-6 w-11 shrink-0 appearance-none rounded-full border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", checked ? "bg-primary" : "bg-muted-foreground/40")}><span className={cn("absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-primary-foreground shadow transition-transform motion-reduce:transition-none", checked ? "translate-x-5" : "translate-x-0")} /></button>
    </div>
  );
});
AutoRenewToggleRow.displayName = "AutoRenewToggleRow";
