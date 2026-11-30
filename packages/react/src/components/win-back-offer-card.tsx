"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface WinBackOfferCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** Headline, for example "Stay for 50% off". */
  headline: string;
  /** Terms, for example "For your next 3 months". */
  terms: string;
  /** Offer expiry text. */
  expires?: string;
  onAccept: () => void;
  onDecline: () => void;
  acceptLabel?: string;
  declineLabel?: string;
  loading?: boolean;
}

/** Retention offer shown during cancellation, with equal weight to accept and decline. */
export const WinBackOfferCard = React.forwardRef<HTMLDivElement, WinBackOfferCardProps>(({ headline, terms, expires, onAccept, onDecline, acceptLabel = "Keep my plan with offer", declineLabel = "No thanks, continue cancelling", loading, className, label, ...props }, ref) => (
  <section ref={ref} aria-label={label ?? "Offer to stay"} className={cn("box-border grid w-full max-w-sm gap-3 rounded-2xl border border-border bg-card p-4", className)} {...props}>
    <div className="grid gap-0.5"><h3 className="m-0 text-lg font-bold text-foreground">{headline}</h3><p className="m-0 text-sm text-muted-foreground">{terms}</p>{expires && <p className="m-0 text-xs text-muted-foreground">{expires}</p>}</div>
    <div className="grid gap-2">
      <button type="button" disabled={loading} aria-busy={loading || undefined} onClick={onAccept} className="h-10 appearance-none rounded-lg border-0 bg-primary text-sm font-semibold text-primary-foreground active:scale-[0.98] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{acceptLabel}</button>
      <button type="button" disabled={loading} onClick={onDecline} className="h-10 appearance-none rounded-lg border border-border bg-transparent text-sm font-semibold text-foreground hover:bg-muted disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{declineLabel}</button>
    </div>
  </section>
));
WinBackOfferCard.displayName = "WinBackOfferCard";
