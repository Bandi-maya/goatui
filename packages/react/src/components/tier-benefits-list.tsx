"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TierBenefit { id: string; text: string; /** Tier needed. */ tier: string }
export interface TierBenefitsListProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  benefits: TierBenefit[];
  /** Member's current tier. */
  currentTier: string;
  /** Tiers from lowest to highest. */
  tiers: string[];
}

/** Benefits by tier. Benefits above the member tier read as locked with the tier name. */
export const TierBenefitsList = React.forwardRef<HTMLUListElement, TierBenefitsListProps>(({ benefits, currentTier, tiers, className, label, ...props }, ref) => {
  const cur = tiers.indexOf(currentTier);
  return (
    <ul ref={ref as React.Ref<HTMLUListElement>} aria-label={label ?? "Tier benefits"} className={cn("m-0 box-border grid w-full max-w-md list-none gap-1.5 p-0", className)} {...(props as React.HTMLAttributes<HTMLUListElement>)}>
      {benefits.map((b) => {
        const open = tiers.indexOf(b.tier) <= cur;
        return (
          <li key={b.id} className={cn("flex items-start gap-2 text-sm", open ? "text-foreground" : "text-muted-foreground")}>
            <svg aria-hidden viewBox="0 0 16 16" className={cn("mt-0.5 h-4 w-4 shrink-0", open ? "text-success" : "text-muted-foreground")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{open ? <path d="M3 8.5l3.2 3L13 4.5" /> : <><rect x="4" y="7" width="8" height="6" rx="1.5" /><path d="M6 7V5.5a2 2 0 0 1 4 0V7" /></>}</svg>
            <span className="flex-1">{b.text}</span>
            {!open && <span className="shrink-0 text-xs">{b.tier}</span>}
          </li>
        );
      })}
    </ul>
  );
});
TierBenefitsList.displayName = "TierBenefitsList";
