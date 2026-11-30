"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, money } from "../lib/ins-utils";

export interface PolicySummaryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /** For example "Home insurance". */
  type: string;
  /** Policy number. Only the last four characters are shown. */
  number: string;
  holder: string;
  /** Sum insured. */
  coverage: number;
  premium: number;
  period?: string;
  renewsOn?: string;
  status?: "active" | "pending" | "lapsed";
  currency?: string;
}

const TONE = { active: "text-success", pending: "text-warning", lapsed: "text-destructive" } as const;

/** A policy at a glance. The policy number is masked. */
const PolicySummaryCard = React.forwardRef<HTMLDivElement, PolicySummaryCardProps>(({ type, number, holder, coverage, premium, period = "mo", renewsOn, status = "active", currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0"><strong className="block text-sm">{type}</strong><span className="text-xs text-muted-foreground">{holder} · ending {number.slice(-4)}</span></div>
      <span className={cn("shrink-0 text-xs font-bold capitalize", TONE[status])}>{status}</span>
    </div>
    <dl className="mt-3 grid grid-cols-2 gap-3">
      <div><dt className="text-xs text-muted-foreground">Coverage</dt><dd className="text-lg font-bold tabular-nums">{money(coverage, currency)}</dd></div>
      <div><dt className="text-xs text-muted-foreground">Premium</dt><dd className="text-lg font-bold tabular-nums">{money(premium, currency)}<span className="text-xs font-normal text-muted-foreground"> / {period}</span></dd></div>
    </dl>
    {renewsOn ? <p className="mt-2 text-xs text-muted-foreground">Renews {renewsOn}</p> : null}
  </div>
));
PolicySummaryCard.displayName = "PolicySummaryCard";

export { PolicySummaryCard };
