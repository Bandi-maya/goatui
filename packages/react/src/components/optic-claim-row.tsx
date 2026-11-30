"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type OpticClaimState = "notClaimed" | "submitted" | "accepted" | "declined";

export interface OpticClaimRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Voucher as written, for example Eye care voucher. */
  voucher: string;
  /** Voucher value. */
  value: number;
  /** Order total. */
  total: number;
  /** Claim state, set by the parent. */
  state: OpticClaimState;
  /** Claim reference as written. */
  reference?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const CLAIM: Record<OpticClaimState, { word: string; tone: keyof typeof FRAME }> = {
  notClaimed: { word: "Not claimed yet", tone: "warning" },
  submitted: { word: "Claim submitted", tone: "plain" },
  accepted: { word: "Claim accepted", tone: "success" },
  declined: { word: "Claim declined", tone: "destructive" },
};

/** A voucher claim row. The voucher and its value, the order total, and the claim state in words (Not claimed yet, Claim submitted, Claim accepted, Claim declined) with a frame from the warning, plain, success and destructive tokens. A line gives the balance to pay: the total less the value while the claim stands, the full total when declined. The state is supplied by the parent. */
const OpticClaimRow = React.forwardRef<HTMLDivElement, OpticClaimRowProps>(({ voucher, value, total, state, reference, currency = "$", className, ...props }, ref) => {
  const c = CLAIM[state];
  const cover = state === "declined" ? 0 : Math.min(value, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[c.tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{voucher}</p><p className="text-sm text-foreground">{money(value, currency)}</p></div>
      {reference && <p className="text-xs text-muted-foreground">Reference {reference}</p>}
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 text-xs text-muted-foreground"><span>Order total</span><span>{money(total, currency)}</span></div>
      <p className="mt-2 text-sm font-semibold text-foreground">{c.word}</p>
      <p role="status" className="text-xs font-semibold text-foreground">Balance to pay {money(Math.max(0, total - cover), currency)}</p>
    </div>
  );
});
OpticClaimRow.displayName = "OpticClaimRow";

export { OpticClaimRow };
