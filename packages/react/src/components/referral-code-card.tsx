"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ReferralCodeCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "onCopy" | "title"> {
  code: string;
  /** Reward text, for example "Give $10, get $10". */
  offer: string;
  /** Referrals that have signed up. */
  referredCount?: number;
  onCopy: (code: string) => void;
  onShare?: (code: string) => void;
  /** Shows Copied on the copy button. The app controls its timing. */
  copied?: boolean;
}

/** Referral code with the offer, copy and share actions and a referral count. */
export const ReferralCodeCard = React.forwardRef<HTMLDivElement, ReferralCodeCardProps>(({ code, offer, referredCount, onCopy, onShare, copied, className, label, ...props }, ref) => (
  <section ref={ref} aria-label={label ?? "Refer a friend"} className={cn("box-border grid w-full max-w-sm gap-3 rounded-2xl border border-border bg-card p-4", className)} {...props}>
    <div className="grid"><h3 className="m-0 text-base font-semibold text-foreground">Refer a friend</h3><p className="m-0 text-sm text-muted-foreground">{offer}</p></div>
    <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed border-border bg-muted px-3 py-2"><span className="font-mono text-base font-semibold tracking-wider text-foreground">{code}</span><button type="button" onClick={() => onCopy(code)} aria-label={`Copy code ${code}`} className="h-7 appearance-none rounded-md border-0 bg-transparent px-2 text-xs font-semibold text-primary hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-live="polite">{copied ? "Copied" : "Copy"}</span></button></div>
    <div className="flex items-center justify-between gap-2">{referredCount !== undefined && <span className="text-xs text-muted-foreground"><strong className="tabular-nums text-foreground">{referredCount}</strong> {referredCount === 1 ? "friend" : "friends"} joined</span>}{onShare && <button type="button" onClick={() => onShare(code)} className="ml-auto h-9 appearance-none rounded-lg border-0 bg-primary px-4 text-xs font-semibold text-primary-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Share</button>}</div>
  </section>
));
ReferralCodeCard.displayName = "ReferralCodeCard";
