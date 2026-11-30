"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BirthdayRewardBannerProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** Headline, for example "Happy birthday, Maya". */
  headline: string;
  /** Reward text, for example "Enjoy 500 bonus points". */
  reward: string;
  /** Expiry text, for example "Use by Dec 31". */
  validUntil?: string;
  onClaim?: () => void;
  claimed?: boolean;
  onDismiss?: () => void;
}

/** Banner for a birthday reward with Claim and Dismiss. */
export const BirthdayRewardBanner = React.forwardRef<HTMLDivElement, BirthdayRewardBannerProps>(({ headline, reward, validUntil, onClaim, claimed, onDismiss, className, label, ...props }, ref) => (
  <section ref={ref} aria-label={label ?? "Birthday reward"} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-2xl border border-border bg-card p-4", className)} {...props}>
    <svg aria-hidden viewBox="0 0 24 24" className="h-9 w-9 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="9" rx="2" /><path d="M4 15c2.7 1.5 5.3 1.5 8 0s5.3-1.5 8 0" /><path d="M12 11V8M12 8c-1.2 0-1.7-.9-1.2-1.8L12 4l1.2 2.2c.5.9 0 1.8-1.2 1.8Z" /></svg>
    <div className="grid min-w-0 flex-1"><h3 className="m-0 text-sm font-semibold text-foreground">{headline}</h3><p className="m-0 text-xs text-muted-foreground">{reward}{validUntil && <span> · {validUntil}</span>}</p></div>
    {claimed ? <span role="status" className="shrink-0 text-xs font-semibold text-success">Claimed</span> : onClaim && <button type="button" onClick={onClaim} className="h-9 shrink-0 appearance-none rounded-lg border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Claim</button>}
    {onDismiss && <button type="button" onClick={onDismiss} aria-label="Dismiss" className="h-8 w-8 shrink-0 appearance-none rounded-full border-0 bg-transparent p-0 text-base leading-none text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">&times;</button>}
  </section>
));
BirthdayRewardBanner.displayName = "BirthdayRewardBanner";
