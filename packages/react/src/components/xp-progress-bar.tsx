"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface XpProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Total XP earned. */
  xp: number;
  /** XP needed for each level step. Level n needs per * n to finish. */
  perLevel?: number;
  /** Fixed level thresholds instead of perLevel: cumulative XP at which each level starts, first is 0. */
  thresholds?: readonly number[];
}

function calc(xp: number, per: number, th?: readonly number[]) {
  if (th && th.length) { let l = 0; for (let i = 0; i < th.length; i++) if (xp >= th[i]) l = i; const a = th[l], b = th[l + 1]; return { level: l + 1, into: xp - a, span: b == null ? 0 : b - a, max: b == null }; }
  let l = 1, rest = xp; while (rest >= per * l) { rest -= per * l; l += 1; }
  return { level: l, into: rest, span: per * l, max: false };
}

/** Level badge, XP bar and XP to next level. Totals tick in on change and reduced motion jumps. */
const XpProgressBar = React.forwardRef<HTMLDivElement, XpProgressBarProps>(({ xp, perLevel = 100, thresholds, className, ...props }, ref) => {
  const c = calc(xp, perLevel, thresholds);
  const pct = c.max ? 100 : (c.into / c.span) * 100;
  return (
    <div ref={ref} className={cn("flex items-center gap-3", className)} {...props}>
      <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-md bg-primary text-primary-foreground"><span className="text-[9px] uppercase leading-none">Lv</span><span className="text-lg font-semibold leading-none tabular-nums">{c.level}</span></span>
      <div className="min-w-0 flex-1">
        <div role="progressbar" aria-label={`Level ${c.level} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className="h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} /></div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">{c.max ? "Max level" : `${c.into.toLocaleString()} / ${c.span.toLocaleString()} XP · ${(c.span - c.into).toLocaleString()} to level ${c.level + 1}`}</p>
      </div>
    </div>
  );
});
XpProgressBar.displayName = "XpProgressBar";

export { XpProgressBar };
