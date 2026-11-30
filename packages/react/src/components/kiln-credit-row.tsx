"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type KilnCreditState = "pending" | "applied";

export interface KilnCredit {
  id: string;
  /** Piece as written, for example Bowl cracked in the kiln. */
  piece: string;
  /** Date as written. */
  date: string;
  /** Credit amount. */
  amount: number;
  /** Pending or applied, set by the studio. */
  state: KilnCreditState;
}

export interface KilnCreditRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Credits for broken pieces. */
  credits: KilnCredit[];
  /** Most credit the studio gives for the term, from the studio. */
  allowance: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A breakage credit row. A meter of the credit applied against the term allowance, a list of broken pieces with the date, the amount and Applied or Pending in words, and a line (Applied $12.00 of $30.00, $8.00 pending). Credits and the allowance are props, nothing is claimed or refunded. */
const KilnCreditRow = React.forwardRef<HTMLDivElement, KilnCreditRowProps>(({ credits, allowance, currency = "$", className, ...props }, ref) => {
  const applied = credits.filter((c) => c.state === "applied").reduce((a, c) => a + c.amount, 0);
  const pending = credits.filter((c) => c.state === "pending").reduce((a, c) => a + c.amount, 0);
  const pct = allowance > 0 ? Math.min(100, (applied / allowance) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="meter" aria-label="Credit applied" aria-valuemin={0} aria-valuemax={allowance} aria-valuenow={Math.min(applied, allowance)} className="h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${pct}%` }} /></div>
      <ul className="mt-2 flex flex-col gap-1">
        {credits.map((c) => (
          <li key={c.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", c.state === "pending" ? "border-dashed border-border" : "border-border")}>
            <span className="min-w-0"><span className="block font-semibold">{c.piece}</span><span className="block text-muted-foreground">{c.date}</span></span>
            <span className="shrink-0 text-right"><span className="block font-semibold">{money(c.amount, currency)}</span><span className="block">{c.state === "applied" ? "Applied" : "Pending"}</span></span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">Applied {money(applied, currency)} of {money(allowance, currency)}{pending > 0 ? `, ${money(pending, currency)} pending` : ""}</p>
    </div>
  );
});
KilnCreditRow.displayName = "KilnCreditRow";

export { KilnCreditRow };
