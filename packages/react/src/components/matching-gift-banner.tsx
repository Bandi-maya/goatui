"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { money } from "../lib/np-utils";

export interface MatchingGiftBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  matcher: string;
  /** Match ratio. 1 matches dollar for dollar, 2 doubles it. */
  ratio?: number;
  /** Match funds still available. */
  remaining?: number;
  endsIn?: string;
  currency?: string;
}

/** A banner that tells donors their gift is matched. */
const MatchingGiftBanner = React.forwardRef<HTMLDivElement, MatchingGiftBannerProps>(({ matcher, ratio = 1, remaining, endsIn, currency = "$", className, ...props }, ref) => {
  const spent = remaining !== undefined && remaining <= 0;
  const head = spent ? `${matcher} match is fully used` : ratio === 1 ? `${matcher} will match your gift dollar for dollar` : `${matcher} will match your gift ${ratio} to 1`;
  return (
    <div ref={ref} role="status" className={cn("w-full max-w-[520px] rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <strong className="block text-sm">{head}</strong>
      {!spent && (remaining !== undefined || endsIn) ? <span className="text-xs text-muted-foreground">{[remaining !== undefined ? `${money(remaining, currency)} left` : null, endsIn].filter(Boolean).join(" · ")}</span> : null}
    </div>
  );
});
MatchingGiftBanner.displayName = "MatchingGiftBanner";

export { MatchingGiftBanner };
