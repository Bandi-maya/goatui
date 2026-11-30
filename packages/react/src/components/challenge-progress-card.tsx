"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);
export interface ChallengeProgressCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  name: string;
  description?: string;
  current: number;
  target: number;
  /** Reward points on completion. */
  rewardPoints: number;
  /** Time left text, for example "5 days left". */
  timeLeft?: string;
  onClaim?: () => void;
  claimed?: boolean;
  locale?: string;
}

/** Challenge with a progress bar, time left and a claim button once complete. */
export const ChallengeProgressCard = React.forwardRef<HTMLDivElement, ChallengeProgressCardProps>(({ name, description, current, target, rewardPoints, timeLeft, onClaim, claimed, locale = "en-US", className, label, ...props }, ref) => {
  const done = current >= target;
  const pct = target > 0 ? Math.round(Math.min(1, Math.max(0, current / target)) * 100) : 100;
  return (
    <article ref={ref} aria-label={label ?? name} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-start justify-between gap-2"><div className="grid min-w-0"><h3 className="m-0 text-sm font-semibold text-foreground">{name}</h3>{description && <p className="m-0 text-xs text-muted-foreground">{description}</p>}</div><span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums text-foreground">+{num(rewardPoints, locale)}</span></div>
      <div role="progressbar" aria-label={`${name} progress`} aria-valuemin={0} aria-valuemax={target} aria-valuenow={Math.min(current, target)} className="h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none", done ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground"><span className="tabular-nums">{num(Math.min(current, target), locale)} of {num(target, locale)}</span>{claimed ? <span className="font-semibold text-success">Claimed</span> : done && onClaim ? <button type="button" onClick={onClaim} className="h-8 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Claim</button> : timeLeft && <span>{timeLeft}</span>}</div>
    </article>
  );
});
ChallengeProgressCard.displayName = "ChallengeProgressCard";
