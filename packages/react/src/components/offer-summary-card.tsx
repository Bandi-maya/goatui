"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, money, pillButton } from "../lib/jobs-utils";

export interface OfferItem {
  label: string;
  amount: number;
}

export interface OfferSummaryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  role: string;
  company: string;
  /** Yearly pay parts: base, bonus, equity value per year. */
  items: readonly OfferItem[];
  currency?: string;
  expires?: string;
  onAccept?: () => void;
  onDecline?: () => void;
}

/** A job offer with a yearly total, its parts, and accept or decline. */
const OfferSummaryCard = React.forwardRef<HTMLDivElement, OfferSummaryCardProps>(({ role, company, items, currency = "$", expires, onAccept, onDecline, className, ...props }, ref) => {
  const total = items.reduce((a, i) => a + i.amount, 0);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <strong className="block text-sm">{role}</strong>
      <span className="text-xs text-muted-foreground">{company}{expires ? ` · expires ${expires}` : ""}</span>
      <output className="mt-2 block text-3xl font-bold tabular-nums">{money(total, currency)}<span className="text-sm font-normal text-muted-foreground"> / yr</span></output>
      <div role="img" aria-label={items.map((i) => `${i.label} ${money(i.amount, currency)}`).join(", ")} className="mt-2 flex h-2 overflow-hidden rounded-full bg-secondary">
        {items.map((i, k) => <i key={i.label} className={cn("h-full", ["bg-primary", "bg-primary/60", "bg-foreground"][k % 3])} style={{ width: `${total ? (i.amount / total) * 100 : 0}%` }} />)}
      </div>
      <dl className="mt-2 grid grid-cols-2 gap-1 text-xs">
        {items.map((i) => (<React.Fragment key={i.label}><dt className="text-muted-foreground">{i.label}</dt><dd className="text-right tabular-nums">{money(i.amount, currency)}</dd></React.Fragment>))}
      </dl>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onAccept} className={cn(pillButton, "flex-1 bg-foreground text-background")}>Accept</button>
        <button type="button" onClick={onDecline} className={cn(pillButton, "flex-1 border border-border")}>Decline</button>
      </div>
    </div>
  );
});
OfferSummaryCard.displayName = "OfferSummaryCard";

export { OfferSummaryCard };
