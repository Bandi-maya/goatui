"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, money, pillButton, useControllable } from "../lib/ins-utils";

export interface QuoteResultTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  insurer: string;
  premium: number;
  period?: string;
  /** For example "$500k cover, $500 deductible". */
  summary?: string;
  currency?: string;
  badge?: string;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** One insurer quote with a select toggle. */
const QuoteResultTile = React.forwardRef<HTMLDivElement, QuoteResultTileProps>(({ insurer, premium, period = "mo", summary, currency = "$", badge, selected, defaultSelected = false, onSelectedChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable(selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} className={cn(cardShell, "w-56", sel && "border-primary", className)} {...props}>
      {badge ? <span className="text-[11px] font-bold uppercase text-primary">{badge}</span> : null}
      <strong className="block text-sm">{insurer}</strong>
      <span className="text-2xl font-bold tabular-nums">{money(premium, currency)}<span className="text-xs font-normal text-muted-foreground"> / {period}</span></span>
      {summary ? <p className="mt-1 text-xs text-muted-foreground">{summary}</p> : null}
      <button type="button" aria-pressed={sel} aria-label={`${sel ? "Selected" : "Select"} ${insurer} quote`} onClick={() => setSel(!sel)} className={cn(pillButton, "mt-3 w-full", sel ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>{sel ? "Selected" : "Select"}</button>
    </div>
  );
});
QuoteResultTile.displayName = "QuoteResultTile";

export { QuoteResultTile };
