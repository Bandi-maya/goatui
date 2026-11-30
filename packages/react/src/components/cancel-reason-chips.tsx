"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface CancelReason { id: string; label: string }
export interface CancelReasonChipsProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  reasons: CancelReason[];
  /** Selected reason ids. Controlled. */
  value: string[];
  onValueChange: (ids: string[]) => void;
  /** Max reasons to pick. Default all. */
  max?: number;
}

/** Multi select chips for why a member is leaving. */
export const CancelReasonChips = React.forwardRef<HTMLDivElement, CancelReasonChipsProps>(({ reasons, value, onValueChange, max, className, label, ...props }, ref) => {
  const full = max !== undefined && value.length >= max;
  const toggle = (id: string) => onValueChange(value.includes(id) ? value.filter((x) => x !== id) : full ? value : [...value, id]);
  return (
    <div ref={ref} role="group" aria-label={label ?? "Reasons for cancelling"} className={cn("box-border flex w-full max-w-md flex-wrap gap-2", className)} {...props}>
      {reasons.map((r) => {
        const on = value.includes(r.id);
        return <button key={r.id} type="button" aria-pressed={on} disabled={!on && full} onClick={() => toggle(r.id)} className={cn("box-border h-9 appearance-none rounded-full border px-3 text-xs font-semibold transition-transform active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary bg-primary/10 text-foreground" : "border-border bg-transparent text-foreground hover:bg-muted")}>{on && <span aria-hidden className="mr-1">{"\u2713"}</span>}{r.label}</button>;
      })}
    </div>
  );
});
CancelReasonChips.displayName = "CancelReasonChips";
