"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable, clamp } from "../lib/ins-utils";

export interface BeneficiaryRowPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  name: string;
  relationship: string;
  /** Share of the payout, 0 to 100. */
  share?: number;
  defaultShare?: number;
  onShareChange?: (share: number) => void;
  onRemove?: () => void;
}

/** A beneficiary with an editable percentage share. */
const BeneficiaryRowWorker = React.forwardRef<HTMLDivElement, BeneficiaryRowPropsWorker>(({ name, relationship, share, defaultShare = 0, onShareChange, onRemove, className, ...props }, ref) => {
  const [s, setS] = useControllable(share, defaultShare, onShareChange);
  return (
    <div ref={ref} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="min-w-0 flex-1"><strong className="block truncate text-sm">{name}</strong><span className="text-xs text-muted-foreground">{relationship}</span></div>
      <label className="flex items-center gap-1 text-sm">
        <input type="number" min={0} max={100} value={s} aria-label={`${name} share percent`} onChange={(e) => setS(clamp(Number(e.target.value) || 0, 0, 100))} className={cn("min-h-11 w-20 rounded-xl border border-border bg-secondary px-2 text-right tabular-nums text-secondary-foreground", focusRing)} />%
      </label>
      {onRemove ? <button type="button" aria-label={`Remove ${name}`} onClick={onRemove} className={cn("grid size-11 place-items-center rounded-full text-muted-foreground", focusRing)}>×</button> : null}
    </div>
  );
});
BeneficiaryRowWorker.displayName = "BeneficiaryRowWorker";

export { BeneficiaryRowWorker };
