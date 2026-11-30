"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, money, useControllable } from "../lib/jobs-utils";

export interface MortgageEstimateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "onRateChange"> {
  price: number;
  /** Down payment as a percentage of the price. */
  downPercent?: number;
  defaultDownPercent?: number;
  onDownPercentChange?: (percent: number) => void;
  /** Annual interest rate as a percentage. */
  rate?: number;
  defaultRate?: number;
  onRateChange?: (rate: number) => void;
  termYears?: number;
  /** Monthly tax and insurance added to the payment. */
  monthlyExtras?: number;
  currency?: string;
}

/** Monthly payment estimate from price, down payment, rate and term. An estimate, not a quote. */
export function monthlyPayment(principal: number, annualRatePercent: number, years: number): number {
  const n = years * 12;
  const r = annualRatePercent / 100 / 12;
  if (principal <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

const MortgageEstimate = React.forwardRef<HTMLDivElement, MortgageEstimateProps>(
  ({ price, downPercent, defaultDownPercent = 20, onDownPercentChange, rate, defaultRate = 6.5, onRateChange, termYears = 30, monthlyExtras = 0, currency = "$", className, ...props }, ref) => {
    const [down, setDown] = useControllable(downPercent, defaultDownPercent, onDownPercentChange);
    const [r, setR] = useControllable(rate, defaultRate, onRateChange);
    const principal = price * (1 - down / 100);
    const pi = monthlyPayment(principal, r, termYears);
    const total = pi + monthlyExtras;
    const interestTotal = pi * termYears * 12 - principal;
    const principalShare = principal + interestTotal > 0 ? (principal / (principal + interestTotal)) * 100 : 100;
    return (
      <div ref={ref} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
        <strong className="text-sm">Monthly estimate</strong>
        <output aria-live="polite" className="mt-1 block text-3xl font-bold tabular-nums">{money(total, currency)}<span className="text-sm font-normal text-muted-foreground"> / mo</span></output>
        <label className="mt-3 block text-xs text-muted-foreground">
          <span className="flex justify-between"><span>Down payment</span><span className="tabular-nums">{down}% · {money((price * down) / 100, currency)}</span></span>
          <input type="range" min={0} max={50} step={1} value={down} onChange={(e) => setDown(Number(e.target.value))} className={cn("h-11 w-full accent-primary", focusRing)} />
        </label>
        <label className="block text-xs text-muted-foreground">
          <span className="flex justify-between"><span>Interest rate</span><span className="tabular-nums">{r.toFixed(2)}%</span></span>
          <input type="range" min={2} max={10} step={0.05} value={r} onChange={(e) => setR(Number(e.target.value))} className={cn("h-11 w-full accent-primary", focusRing)} />
        </label>
        <div role="img" aria-label={`Over ${termYears} years: principal ${money(principal, currency)}, interest ${money(interestTotal, currency)}`} className="mt-2 flex h-2 overflow-hidden rounded-full bg-secondary">
          <i className="h-full bg-primary" style={{ width: `${principalShare}%` }} />
          <i className="h-full bg-warning" style={{ width: `${100 - principalShare}%` }} />
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-1 text-xs">
          <dt className="text-muted-foreground">Principal and interest</dt><dd className="text-right tabular-nums">{money(pi, currency)}</dd>
          {monthlyExtras ? (<><dt className="text-muted-foreground">Tax and insurance</dt><dd className="text-right tabular-nums">{money(monthlyExtras, currency)}</dd></>) : null}
          <dt className="text-muted-foreground">Total interest</dt><dd className="text-right tabular-nums">{money(interestTotal, currency)}</dd>
        </dl>
        <p className="mt-2 text-[11px] text-muted-foreground">An estimate for a {termYears}-year fixed loan. Not a quote.</p>
      </div>
    );
  }
);
MortgageEstimate.displayName = "MortgageEstimate";

export { MortgageEstimate };
