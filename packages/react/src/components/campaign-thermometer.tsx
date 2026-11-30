"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, clamp, money } from "../lib/np-utils";

export interface CampaignThermometerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  raised: number;
  goal: number;
  donors?: number;
  /** For example "12 days left". */
  timeLeft?: string;
  currency?: string;
}

/** A fundraising thermometer: a vertical fill with the raised amount and percent. */
const CampaignThermometer = React.forwardRef<HTMLDivElement, CampaignThermometerProps>(({ raised, goal, donors, timeLeft, currency = "$", className, ...props }, ref) => {
  const pct = goal > 0 ? Math.round((raised / goal) * 100) : 0;
  return (
    <div ref={ref} className={cn(cardShell, "flex max-w-[300px] gap-4", className)} {...props}>
      <div role="meter" aria-label="Campaign progress" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(raised, goal)} aria-valuetext={`${pct}% of goal`} className="relative h-40 w-6 shrink-0 overflow-hidden rounded-full bg-secondary">
        <div className="absolute inset-x-0 bottom-0 rounded-full bg-primary transition-[height] duration-500 motion-reduce:transition-none" style={{ height: `${clamp(pct, 0, 100)}%` }} />
      </div>
      <div className="flex flex-col justify-between">
        <div><span className="text-3xl font-bold tabular-nums">{money(raised, currency)}</span><span className="block text-xs text-muted-foreground">raised of {money(goal, currency)} goal</span></div>
        <div className="text-sm"><strong className="tabular-nums">{pct}%</strong> funded{donors !== undefined ? <span className="block text-xs text-muted-foreground">{donors.toLocaleString("en-US")} donors</span> : null}{timeLeft ? <span className="block text-xs text-muted-foreground">{timeLeft}</span> : null}</div>
      </div>
    </div>
  );
});
CampaignThermometer.displayName = "CampaignThermometer";

export { CampaignThermometer };
