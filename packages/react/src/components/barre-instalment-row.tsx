"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreInstalmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Instalments of the term fee. */
  instalments: BarreInstalment[];
  /** Currency symbol. */
  currency?: string;
}

export interface BarreInstalment {
  id: string;
  /** Label as written, for example Instalment 1. */
  label: string;
  /** Amount of the instalment. */
  amount: number;
  /** State from the ledger. */
  state: "paid" | "due" | "overdue";
  /** Date as written, for example 1 Dec. */
  when?: string;
}
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A term fee instalment row. Each instalment with its amount and a state in words with a mark (Paid with a tick, Due with a ring, Overdue with a cross and a destructive frame), and a line that counts them (2 of 4 paid, $120.00 to pay, or All 4 paid). Amounts and states come from the ledger, nothing is charged. */
const BarreInstalmentRow = React.forwardRef<HTMLDivElement, BarreInstalmentRowProps>(({ instalments, currency = "$", className, ...props }, ref) => {
  const paid = instalments.filter((i) => i.state === "paid");
  const owed = instalments.filter((i) => i.state !== "paid").reduce((s, i) => s + i.amount, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {instalments.map((i) => (
          <li key={i.id} className={cn("flex items-center justify-between gap-3 rounded-md border-2 bg-card p-3", FRAME[i.state === "overdue" ? "destructive" : "plain"])}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{i.label}</span><span className="block text-xs text-muted-foreground">{money(i.amount, currency)}{i.when ? `, ${i.when}` : ""}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{i.state === "paid" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : i.state === "overdue" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{i.state === "paid" ? "Paid" : i.state === "overdue" ? "Overdue" : "Due"}</span>
          </li>))}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{paid.length === instalments.length ? `All ${instalments.length} paid` : `${paid.length} of ${instalments.length} paid, ${money(owed, currency)} to pay`}</p>
    </div>
  );
});
BarreInstalmentRow.displayName = "BarreInstalmentRow";

export { BarreInstalmentRow };
