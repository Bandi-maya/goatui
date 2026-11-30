"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MolarPlanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Total to pay in instalments. */
  total: number;
  /** Number of instalments. */
  instalments: number;
  /** Instalments paid. */
  paid: number;
  /** Next due date as written. */
  nextOn?: string;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A payment plan row. One dot for each instalment, paid ones solid with the rest open, the instalment amount worked from the total, and a line in words (2 of 6 instalments paid, $50.00 each, next 4 Nov). Figures and dates are props from the clinic, nothing is taken. */
const MolarPlanRow = React.forwardRef<HTMLDivElement, MolarPlanRowProps>(({ total, instalments, paid, nextOn, currency = "$", className, ...props }, ref) => {
  const each = instalments > 0 ? total / instalments : 0;
  const done = paid >= instalments;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: instalments }, (_, i) => <span key={i} className={cn("block h-4 w-4 rounded-full border-2 border-foreground", i < paid ? "bg-foreground" : "bg-card")} />)}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{done ? `All ${plural(instalments, "instalment")} paid` : `${paid} of ${plural(instalments, "instalment")} paid, ${money(each, currency)} each${nextOn ? `, next ${nextOn}` : ""}`}</p>
    </div>
  );
});
MolarPlanRow.displayName = "MolarPlanRow";

export { MolarPlanRow };
