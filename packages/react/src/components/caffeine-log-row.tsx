"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CaffeineDrink { id: string; label: string; mg: number; /** Clock time HH:MM. */ time: string }

export interface CaffeineLogRowProps extends React.HTMLAttributes<HTMLDivElement> {
  drinks: readonly CaffeineDrink[];
  /** Daily limit in mg. */
  limitMg?: number;
  /** Last time you want caffeine, HH:MM. Later drinks are flagged. */
  cutoff?: string;
  onRemove?: (id: string) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Today's caffeine. A bar shows mg against the limit with the state in words, and every drink is listed with its time. Drinks after the cutoff time carry the words After cutoff. */
const CaffeineLogRow = React.forwardRef<HTMLDivElement, CaffeineLogRowProps>(({ drinks, limitMg = 400, cutoff = "14:00", onRemove, className, ...props }, ref) => {
  const total = drinks.reduce((a, d) => a + d.mg, 0), over = total > limitMg, left = limitMg - total;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-semibold text-foreground">Caffeine today</p><p aria-live="polite" className="text-sm text-foreground"><span className="text-lg font-semibold tabular-nums">{total} mg</span>, {over ? `${-left} mg over the limit` : `${left} mg left`}</p></div>
      <div role="progressbar" aria-label="Caffeine against limit" aria-valuemin={0} aria-valuemax={limitMg} aria-valuenow={Math.min(total, limitMg)} className="mt-2 h-3 rounded-[3px] border-2 border-foreground"><div style={{ width: `${Math.min(100, (total / limitMg) * 100)}%` }} className="h-full bg-foreground" /></div>
      <ul className="mt-2 flex flex-col gap-1">
        {drinks.map((d) => { const late = d.time > cutoff; return (
          <li key={d.id} className="flex items-center gap-2 text-sm text-foreground"><span className="w-12 shrink-0 text-xs font-semibold tabular-nums">{d.time}</span><span className="min-w-0 flex-1 break-words">{d.label}{late && <span className="ml-2 rounded-md border border-foreground px-1 text-xs font-semibold">After cutoff</span>}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{d.mg} mg</span>{onRemove && <button type="button" aria-label={`Remove ${d.label} at ${d.time}`} onClick={() => onRemove(d.id)} className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border", focus)}><svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l10 10M15 5L5 15" /></svg></button>}</li>
        ); })}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">Limit {limitMg} mg, last cup by {cutoff}.</p>
    </div>
  );
});
CaffeineLogRow.displayName = "CaffeineLogRow";

export { CaffeineLogRow };
