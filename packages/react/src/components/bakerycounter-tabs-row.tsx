"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterTabsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Customer accounts with an amount owing. */
  tabs: BakerycounterTab[];
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

export interface BakerycounterTab {
  id: string;
  /** Customer as written. */
  label: string;
  /** Amount owing. */
  owed: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A customer tabs row. A ruled line for each account with the name at the left and the amount owing at the right, and a line in words (Tabs 3 owing, $41.00 in all). Amounts are props from the desk, nothing is advised. */
const BakerycounterTabsRow = React.forwardRef<HTMLDivElement, BakerycounterTabsRowProps>(({ tabs, currency = "$", className, ...props }, ref) => {
  const total = tabs.reduce((a, t) => a + t.owed, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="border-t-2 border-foreground">{tabs.map((t) => (<li key={t.id} className="flex justify-between border-b-2 border-foreground py-1 text-xs font-bold tabular-nums text-foreground"><span>{t.label}</span><span>{money(t.owed, currency)}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{tabs.length === 0 ? "Tabs none owing" : `Tabs ${tabs.length} owing, ${money(total, currency)} in all`}</p>
    </div>
  );
});
BakerycounterTabsRow.displayName = "BakerycounterTabsRow";

export { BakerycounterTabsRow };
