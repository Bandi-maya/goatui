"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CravingOutcome = "resisted" | "gave-in" | "riding";

export interface CravingLogRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  craving: string;
  /** Time as text, for example 21:40. */
  time: string;
  /** Strength from 1 to 10. */
  intensity: number;
  outcome: CravingOutcome;
  note?: string;
  onRemove?: () => void;
}

const WORD: Record<CravingOutcome, string> = { resisted: "Resisted", "gave-in": "Gave in", riding: "Riding it out" };
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** One craving in a log. The time, what it was, strength as ten steps with the number, and the outcome in words with a mark: tick for resisted, cross for gave in, dots for still riding it. */
const CravingLogRow = React.forwardRef<HTMLLIElement, CravingLogRowProps>(({ craving, time, intensity, outcome, note, onRemove, className, ...props }, ref) => {
  const n = Math.max(0, Math.min(10, Math.round(intensity)));
  return (
    <li ref={ref} className={cn("flex w-full max-w-md items-start gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <span className="w-12 shrink-0 pt-0.5 text-xs font-semibold tabular-nums text-foreground">{time}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">{craving}</p>
          <p className="flex shrink-0 items-center gap-1 text-xs font-semibold text-foreground">
            <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{outcome === "resisted" ? <path d="M4 10.5l4 4 8-9" /> : outcome === "gave-in" ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M4 10h.01M10 10h.01M16 10h.01" />}</svg>{WORD[outcome]}</p></div>
        <div className="mt-1.5 flex items-center gap-2"><span role="img" aria-label={`Strength ${n} of 10`} className="flex flex-1 gap-0.5">{Array.from({ length: 10 }, (_, k) => <span key={k} className={cn("h-2 flex-1 rounded-sm border border-foreground", k < n ? "bg-foreground" : "bg-transparent")} />)}</span><span aria-hidden className="text-xs tabular-nums text-muted-foreground">{n}/10</span></div>
        {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
      </div>
      {onRemove && <button type="button" aria-label={`Remove craving at ${time}`} onClick={onRemove} className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border", focus)}><svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l10 10M15 5L5 15" /></svg></button>}
    </li>
  );
});
CravingLogRow.displayName = "CravingLogRow";

export { CravingLogRow };
