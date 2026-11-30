"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { tipIndexForDate } from "./onboarding-utils";

export interface Tip {
  id: string;
  title: string;
  body: string;
}

export interface TipOfTheDayCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  tips: readonly Tip[];
  /** Picks today's tip: the same tip for everyone on the same UTC day. Pass a fixed date in tests. */
  date?: Date;
  onDismiss?: () => void;
  /** Adds a "Don't show tips" checkbox. */
  onDontShowAgainChange?: (value: boolean) => void;
}

/** One tip, chosen by day, with Next tip and Dismiss. Nothing renders when there are no tips. */
const TipOfTheDayCard = React.forwardRef<HTMLElement, TipOfTheDayCardProps>(({ tips, date, onDismiss, onDontShowAgainChange, className, ...props }, ref) => {
  const start = React.useMemo(() => tipIndexForDate(date ?? new Date(), tips.length), [date, tips.length]);
  const [offset, setOffset] = React.useState(0);
  if (tips.length === 0) return null;
  const tip = tips[(start + offset) % tips.length];
  return (
    <aside ref={ref} aria-label="Tip of the day" className={cn("w-80 rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">Tip of the day</p>
      <h3 className="mt-1 text-sm font-semibold">{tip.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{tip.body}</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        {onDontShowAgainChange ? <label className="flex min-h-8 cursor-pointer items-center gap-2 text-xs text-muted-foreground"><input type="checkbox" onChange={(e) => onDontShowAgainChange(e.target.checked)} className="size-4 accent-primary" />Don&apos;t show tips</label> : <span />}
        <span className="flex gap-1">
          {tips.length > 1 && <button type="button" onClick={() => setOffset((o) => o + 1)} className="min-h-8 cursor-pointer rounded-md border border-border px-3 text-xs hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Next tip</button>}
          {onDismiss && <button type="button" onClick={onDismiss} className="min-h-8 cursor-pointer rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Dismiss</button>}
        </span>
      </div>
    </aside>
  );
});
TipOfTheDayCard.displayName = "TipOfTheDayCard";

export { TipOfTheDayCard };
