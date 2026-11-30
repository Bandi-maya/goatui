"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SubscriptionItem {
  id: string;
  name: string;
  /** Price per cycle. */
  price: number;
  cycle: "month" | "year";
  on: boolean;
}

export interface SubscriptionManagerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title?: string;
  subs?: readonly SubscriptionItem[];
  defaultSubs?: readonly SubscriptionItem[];
  onSubsChange?: (subs: SubscriptionItem[]) => void;
  formatPrice?: (n: number) => string;
}

/** A subscription list with pause switches and a live monthly-cost total. */
const SubscriptionManagerCard = React.forwardRef<HTMLDivElement, SubscriptionManagerCardProps>(
  ({ title = "Subscriptions", subs, defaultSubs = [], onSubsChange, formatPrice = (n) => String(Math.round(n)), className, ...props }, ref) => {
    const [inner, setInner] = React.useState<SubscriptionItem[]>([...defaultSubs]);
    const list = subs ? [...subs] : inner;
    const monthly = list.filter((s) => s.on).reduce((t, s) => t + (s.cycle === "year" ? s.price / 12 : s.price), 0);
    const toggle = (id: string) => {
      const next = list.map((s) => (s.id === id ? { ...s, on: !s.on } : s));
      if (!subs) setInner(next);
      onSubsChange?.(next);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-baseline justify-between">
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          <span className="text-xs font-semibold tabular-nums text-muted-foreground">{formatPrice(monthly)}/mo</span>
        </header>
        <ul className="mt-2 divide-y divide-border">
          {list.map((s) => (
            <li key={s.id} className="flex items-center gap-2.5 py-2.5">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block truncate text-xs font-semibold text-foreground">{s.name}</strong>
                <span className="text-[11px] tabular-nums text-muted-foreground">
                  {formatPrice(s.price)}/{s.cycle === "year" ? "yr" : "mo"}
                </span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={s.on}
                aria-label={"Pause " + s.name}
                onClick={() => toggle(s.id)}
                className={cn(
                  "relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  s.on ? "bg-primary" : "bg-muted"
                )}
              >
                <i className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-transform", s.on ? "translate-x-[22px]" : "translate-x-0.5")} />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center justify-between border-t border-border pt-2 text-xs">
          <span className="text-muted-foreground">Active monthly cost</span>
          <strong className="tabular-nums text-foreground">{formatPrice(monthly)}</strong>
        </div>
        <p aria-live="polite" className="mt-1 text-[11px] text-muted-foreground">
          {list.filter((s) => s.on).length} of {list.length} active. Paused ones renew nothing.
        </p>
      </div>
    );
  }
);
SubscriptionManagerCard.displayName = "SubscriptionManagerCard";

export { SubscriptionManagerCard };
