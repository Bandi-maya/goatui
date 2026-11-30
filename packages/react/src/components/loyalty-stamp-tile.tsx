"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LoyaltyStampTileProps extends Base {
  /** Stamps collected. */
  stamps: number;
  /** Stamps for a free item. */
  goal: number;
  /** Reward text, for example "Free jar of honey". */
  reward?: string;
}

/** Loyalty stamp tile. Says N of M stamps and what the reward is. */
export const LoyaltyStampTile = React.forwardRef<HTMLDivElement, LoyaltyStampTileProps>(({ stamps, goal, reward, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Stamp card"}</p>
      <div className="mt-2 flex flex-wrap gap-1.5" aria-hidden="true">{Array.from({ length: goal }, (_, i) => <span key={i} className={cn("h-5 w-5 rounded-full border border-border", i < stamps ? "bg-primary" : "bg-muted")} />)}</div>
      <p className="m-0 mt-2 text-sm font-semibold tabular-nums text-foreground">{stamps >= goal ? "Reward ready" : `${stamps} of ${goal} stamps`}</p>
      {reward && <p className="m-0 text-xs text-muted-foreground">{reward}</p>}
    </div>
  );
});
LoyaltyStampTile.displayName = "LoyaltyStampTile";
