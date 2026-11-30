"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { smallBtn } from "../lib/status-kit";

export interface QuoteComparisonRowProps {
  vendor: string;
  price: number;
  /** Lowest price among the quotes, to show the gap. */
  lowest?: number;
  currency?: string;
  locale?: string;
  leadTime?: string;
  terms?: string;
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
}

/** One vendor quote in a comparison list. Shows the gap to the lowest price in words and a Select button with aria-pressed. */
function QuoteComparisonRow({ vendor, price, lowest, currency = "USD", locale = "en-US", leadTime, terms, selected = false, onSelect, className }: QuoteComparisonRowProps) {
  const f = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const gap = lowest !== undefined ? price - lowest : 0;
  return (
    <div className={cn("flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-3 text-card-foreground", selected ? "border-primary" : "border-border", className)}>
      <div className="min-w-32 flex-1"><p className="text-sm font-medium text-foreground">{vendor}</p><p className="text-xs text-muted-foreground">{[leadTime && `Lead time ${leadTime}`, terms].filter(Boolean).join(", ")}</p></div>
      <div className="text-right"><p className="text-sm font-semibold tabular-nums text-foreground">{f(price)}</p><p className="text-xs text-muted-foreground">{lowest === undefined ? "" : gap === 0 ? "Lowest price" : `${f(gap)} above lowest`}</p></div>
      <button type="button" aria-pressed={selected} aria-label={`${selected ? "Selected" : "Select"} quote from ${vendor}`} onClick={onSelect} className={cn(smallBtn, selected ? "bg-primary text-primary-foreground hover:bg-primary" : "border border-border")}>{selected ? "Selected" : "Select"}</button>
    </div>
  );
}

export { QuoteComparisonRow };
