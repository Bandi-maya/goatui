"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface CaregiverHandoffCardProps extends React.HTMLAttributes<HTMLDivElement> {
  from?: string;
  to?: string;
  lastFed?: string;
  lastSlept?: string;
  lastChanged?: string;
  note?: string;
}

/** Caregiver handoff note card: last-events summary plus a written note. */
export const CaregiverHandoffCard = React.forwardRef<HTMLDivElement, CaregiverHandoffCardProps>(function CaregiverHandoffCard(
  { className, from = "Maya", to = "Grandma", lastFed = "9:30 AM", lastSlept = "woke 11:45 AM", lastChanged = "11:50 AM", note = "Ate well this morning. Due for a nap around 2 PM; white noise machine is on the shelf.", ...props }, ref
) {
  return (
    <article ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-2.5">
        <InitialsAvatar name={from} size={30} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-semibold text-foreground">{from} to {to}</p>
          <p className="break-words text-xs text-muted-foreground">Handoff note</p>
        </div>
        <InitialsAvatar name={to} size={30} className="shrink-0" />
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          { label: "Last fed", value: lastFed },
          { label: "Last slept", value: lastSlept },
          { label: "Last changed", value: lastChanged },
        ].map((s) => (
          <div key={s.label} className="rounded-lg bg-muted px-1 py-1.5">
            <dt className="text-[9px] font-semibold uppercase text-muted-foreground">{s.label}</dt>
            <dd className="mt-0.5 break-words text-[11px] font-medium tabular-nums text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 break-words rounded-lg bg-muted p-2.5 text-xs leading-relaxed text-muted-foreground">{note}</p>
    </article>
  );
});
