"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GroupSaveRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Travellers in the booking now. */
  travellers: number;
  /** Travellers needed for the saving, from the scheme. */
  minTravellers: number;
  /** Saving percent, from the scheme. */
  percent: number;
  /** Fare per traveller. */
  fare: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A group save row. Separate fares against the group total side by side, and the saving in words (Group save applied, you save $24.00) or how many more travellers unlock it. Scheme and fares are props, nothing is checked or bought. */
const GroupSaveRow = React.forwardRef<HTMLDivElement, GroupSaveRowProps>(({ travellers, minTravellers, percent, fare, currency = "$", className, ...props }, ref) => {
  const on = travellers >= minTravellers;
  const sep = fare * travellers;
  const grp = sep * (1 - percent / 100);
  const more = minTravellers - travellers;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", on ? "border-success" : "border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{travellers} {travellers === 1 ? "traveller" : "travellers"}, Group save from {minTravellers}</p>
      <dl className="mt-1 grid grid-cols-2 gap-3 text-xs"><div><dt className="text-muted-foreground">Separate fares</dt><dd className="font-semibold text-foreground">{money(sep, currency)}</dd></div><div><dt className="text-muted-foreground">{on ? `Group fare, ${percent}% off` : "Group fare"}</dt><dd className="font-semibold text-foreground">{on ? money(grp, currency) : "Not yet"}</dd></div></dl>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Group save applied, you save ${money(sep - grp, currency)}` : `Add ${more} more ${more === 1 ? "traveller" : "travellers"} to save ${percent}%`}</p>
    </div>
  );
});
GroupSaveRow.displayName = "GroupSaveRow";

export { GroupSaveRow };
