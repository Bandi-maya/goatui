"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FeedLogRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  /** Date text for the feed. */
  date: string;
  product: string;
  /** Nitrogen, phosphorus and potassium ratio, for example 10-10-10. */
  npk?: string;
  amount?: string;
  /** Days until the next feed. Zero or less means due. */
  nextIn?: number;
  note?: string;
}

/** One fertiliser feed in a log. The date, the product, the N-P-K ratio as three labelled numbers, the amount, and when the next feed is due in words. */
const FeedLogRow = React.forwardRef<HTMLLIElement, FeedLogRowProps>(({ date, product, npk, amount, nextIn, note, className, ...props }, ref) => {
  const parts = npk?.split("-") ?? [];
  return (
    <li ref={ref} className={cn("flex w-full max-w-md items-start gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <span className="w-14 shrink-0 pt-0.5 text-xs font-semibold text-foreground">{date}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">{product}</p>{amount && <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{amount}</p>}</div>
        {parts.length === 3 && <p className="mt-1 flex gap-3 text-xs tabular-nums text-foreground" aria-label={`Nitrogen ${parts[0]}, phosphorus ${parts[1]}, potassium ${parts[2]}`}>{["N", "P", "K"].map((k, i) => <span key={k}><span className="font-semibold">{k}</span> {parts[i]}</span>)}</p>}
        {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
        {nextIn !== undefined && <p className={cn("mt-1 text-xs", nextIn <= 0 ? "font-semibold text-foreground" : "text-muted-foreground")}>{nextIn <= 0 ? "Next feed is due." : `Next feed in ${nextIn} day${nextIn === 1 ? "" : "s"}.`}</p>}
      </div>
    </li>
  );
});
FeedLogRow.displayName = "FeedLogRow";

export { FeedLogRow };
