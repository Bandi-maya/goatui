"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ShieldCheckIcon } from "./trust-icons";

export interface GuaranteeCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Length of the guarantee in days. */
  days: number;
  title?: string;
  description?: string;
  /** Call-to-action label. Renders a button when onLearnMore is set. */
  actionLabel?: string;
  onLearnMore?: () => void;
}

/** A guarantee card with a large day count in a ring, a short promise, and an optional text action. */
const GuaranteeCard = React.forwardRef<HTMLElement, GuaranteeCardProps>(({ days, title = "Money-back guarantee", description = "Not happy? Return it within the window for a full refund. No questions asked.", actionLabel = "How it works", onLearnMore, className, ...props }, ref) => (
  <section ref={ref} aria-label={title} className={cn("flex w-[30rem] max-w-full items-center gap-4 rounded-2xl border border-border bg-card p-4", className)} {...props}>
    <div aria-hidden className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-4 border-primary"><span className="text-2xl font-semibold leading-6 tabular-nums text-foreground">{days}</span><span className="text-[11px] uppercase tracking-wide text-muted-foreground">days</span></div>
    <div className="min-w-0"><h3 className="m-0 flex items-center gap-1.5 text-base font-semibold text-foreground"><ShieldCheckIcon className="h-4 w-4 shrink-0" />{title}</h3>
      <p className="m-0 mt-1 text-sm leading-5 text-muted-foreground">{description}</p>
      {onLearnMore && <button type="button" onClick={onLearnMore} className="-ml-3 mt-1 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium text-foreground underline underline-offset-2 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{actionLabel}</button>}</div>
  </section>
));
GuaranteeCard.displayName = "GuaranteeCard";

export { GuaranteeCard };
