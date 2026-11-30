"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, focusRing, useControllable } from "../lib/game-utils";

export interface QuestProgressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  title: string;
  progress: number;
  target: number;
  reward?: string;
  claimed?: boolean;
  defaultClaimed?: boolean;
  onClaimedChange?: (claimed: boolean) => void;
}

/** A quest with a progress meter. A finished quest shows a claim button, then "Claimed". */
const QuestProgressRow = React.forwardRef<HTMLDivElement, QuestProgressRowProps>(({ title, progress, target, reward, claimed, defaultClaimed = false, onClaimedChange, className, ...props }, ref) => {
  const [done, setDone] = useControllable(claimed, defaultClaimed, onClaimedChange);
  const complete = progress >= target;
  return (
    <div ref={ref} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between text-sm"><strong className="truncate">{title}</strong><span className="tabular-nums text-muted-foreground">{Math.min(progress, target)}/{target}</span></div>
        <Meter value={Math.min(progress, target)} max={target} label={`${title} progress`} className="mt-1" />
        {reward ? <span className="text-xs text-muted-foreground">Reward: {reward}</span> : null}
      </div>
      {complete ? (done ? <span className="text-xs font-bold text-success">Claimed</span> : <button type="button" onClick={() => setDone(true)} className={cn("min-h-11 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground", focusRing)}>Claim</button>) : null}
    </div>
  );
});
QuestProgressRow.displayName = "QuestProgressRow";

export { QuestProgressRow };
