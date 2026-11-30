"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, money } from "../lib/ins-utils";

export interface PremiumPart {
  label: string;
  amount: number;
}

export interface PremiumBreakdownBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  parts: readonly PremiumPart[];
  period?: string;
  currency?: string;
}

/** A premium split into its parts as a stacked bar with a legend. */
const PremiumBreakdownBar = React.forwardRef<HTMLDivElement, PremiumBreakdownBarProps>(({ parts, period = "mo", currency = "$", className, ...props }, ref) => {
  const total = parts.reduce((a, p) => a + p.amount, 0);
  const opacity = (i: number) => Math.max(0.25, 1 - i * 0.22);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
      <div className="flex items-baseline justify-between"><strong className="text-sm">Premium</strong><span className="text-lg font-bold tabular-nums">{money(total, currency)} / {period}</span></div>
      <div role="img" aria-label={parts.map((p) => `${p.label} ${money(p.amount, currency)}`).join(", ")} className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-secondary">
        {parts.map((p, i) => <div key={p.label} className="bg-primary" style={{ width: `${total ? (p.amount / total) * 100 : 0}%`, opacity: opacity(i) }} />)}
      </div>
      <ul className="mt-3 space-y-1 text-sm">
        {parts.map((p, i) => <li key={p.label} className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-full bg-primary" style={{ opacity: opacity(i) }} /><span className="flex-1">{p.label}</span><span className="tabular-nums text-muted-foreground">{money(p.amount, currency)}</span></li>)}
      </ul>
    </div>
  );
});
PremiumBreakdownBar.displayName = "PremiumBreakdownBar";

export { PremiumBreakdownBar };
