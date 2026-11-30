"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);
export interface RewardCatalogCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  name: string;
  src?: string;
  /** Points cost. */
  cost: number;
  /** Points the member has. Decides if redeem is allowed. */
  balance: number;
  /** Tier needed, shown when locked. */
  requiredTier?: string;
  locked?: boolean;
  onRedeem: () => void;
  locale?: string;
}

/** Reward with its points cost. Shows how many points are missing when the balance is short. */
export const RewardCatalogCard = React.forwardRef<HTMLDivElement, RewardCatalogCardProps>(({ name, src, cost, balance, requiredTier, locked, onRedeem, locale = "en-US", className, label, ...props }, ref) => {
  const short = cost - balance;
  const can = !locked && short <= 0;
  return (
    <article ref={ref} aria-label={label ?? name} className={cn("box-border grid w-full max-w-[14rem] overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
      <div className="aspect-[4/3] w-full bg-muted">{src && <img src={src} alt="" className={cn("block h-full w-full object-cover", locked && "opacity-50")} />}</div>
      <div className="grid gap-2 p-3">
        <div className="grid"><span className="text-sm font-semibold text-foreground">{name}</span><span className="text-xs tabular-nums text-muted-foreground">{num(cost, locale)} points</span></div>
        <button type="button" disabled={!can} onClick={onRedeem} className="h-9 appearance-none rounded-lg border-0 bg-primary text-xs font-semibold text-primary-foreground active:scale-95 disabled:bg-muted disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{locked ? (requiredTier ? `${requiredTier} members only` : "Locked") : short > 0 ? `${num(short, locale)} more points` : "Redeem"}</button>
      </div>
    </article>
  );
});
RewardCatalogCard.displayName = "RewardCatalogCard";
