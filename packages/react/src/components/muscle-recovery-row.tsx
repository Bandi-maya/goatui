"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MuscleRecoveryRowProps extends React.HTMLAttributes<HTMLDivElement> {
  muscle: string;
  /** Hours since it was last trained. */
  hoursSince: number;
  /** Hours it needs to recover. */
  recoveryHours?: number;
  onTrain?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A muscle group with how recovered it is. A five step bar fills as hours pass and the state is a word, Ready or Recovering with the hours left. */
const MuscleRecoveryRow = React.forwardRef<HTMLDivElement, MuscleRecoveryRowProps>(({ muscle, hoursSince, recoveryHours = 48, onTrain, className, ...props }, ref) => {
  const share = Math.min(1, Math.max(0, hoursSince / recoveryHours)), ready = share >= 1, left = Math.ceil(recoveryHours - hoursSince), filled = Math.round(share * 5);
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border border-border bg-card px-3 py-2", className)} {...props}>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2"><p className="text-sm font-semibold text-foreground">{muscle}</p><p className="text-xs text-muted-foreground">{hoursSince < 1 ? "Trained just now" : `Trained ${Math.round(hoursSince)} h ago`}</p></div>
        <div role="img" aria-label={`${Math.round(share * 100)} percent recovered`} className="mt-1.5 flex gap-1">{[0, 1, 2, 3, 4].map((i) => <span key={i} className={cn("h-2 flex-1 rounded-[2px] border", i < filled ? "border-foreground bg-foreground" : "border-border")} />)}</div>
        <p className="mt-1 text-xs font-semibold text-foreground">{ready ? "Ready" : `Recovering, ${left} h left`}</p>
      </div>
      {onTrain && <button type="button" onClick={onTrain} aria-label={`Train ${muscle}`} className={cn("min-h-10 rounded-md border-2 px-3 text-sm font-semibold", ready ? "border-foreground bg-foreground text-background" : "border-border text-foreground", focus)}>Train</button>}
    </div>
  );
});
MuscleRecoveryRow.displayName = "MuscleRecoveryRow";

export { MuscleRecoveryRow };
