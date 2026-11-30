"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeDepositRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price of the service. */
  price: number;
  /** Deposit amount. */
  deposit: number;
  /** True once the shop has the deposit. */
  paid: boolean;
  /** Currency symbol. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A deposit row. The service price, the deposit and whether it is paid in words (Deposit $10.00 paid, $20.00 due at the chair, or Deposit $10.00 not paid yet) with a tick or a dashed outline. Amounts and the paid flag are props from the shop, nothing is taken. */
const FadeDepositRow = React.forwardRef<HTMLDivElement, FadeDepositRowProps>(({ price, deposit, paid, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[paid ? "success" : "plain"], !paid && "border-dashed", className)} {...props}>
    <p className="text-xs text-muted-foreground">Service {money(price, currency)}</p>
    <p role="status" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-foreground">{paid ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{paid ? `Deposit ${money(deposit, currency)} paid, ${money(Math.max(0, price - deposit), currency)} due at the chair` : `Deposit ${money(deposit, currency)} not paid yet`}</p>
  </div>
));
FadeDepositRow.displayName = "FadeDepositRow";

export { FadeDepositRow };
