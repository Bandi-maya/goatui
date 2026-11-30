"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProxyBidRowProps extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit" | "onChange"> {
  /** Lowest bid that is allowed now. */
  minimum: number;
  currency?: string;
  /** Existing maximum, if one is set. */
  value?: number;
  onSubmitMax?: (max: number) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A maximum, or proxy, bid input. The amount field checks itself against the minimum and says why it is not valid in words, a line explains that the system bids only as much as needed, and Save max confirms. Saved state reads Max set at the amount. */
const ProxyBidRow = React.forwardRef<HTMLFormElement, ProxyBidRowProps>(({ minimum, currency = "$", value, onSubmitMax, className, ...props }, ref) => {
  const [text, setText] = React.useState(value ? String(value) : ""), [saved, setSaved] = React.useState<number | null>(value ?? null), id = React.useId();
  const n = Number(text.replace(/,/g, "")), bad = text !== "" && (!Number.isFinite(n) || n < minimum);
  return (
    <form ref={ref} noValidate onSubmit={(e) => { e.preventDefault(); if (text !== "" && !bad) { setSaved(n); onSubmitMax?.(n); } }} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <label htmlFor={id} className="text-sm font-semibold text-foreground">Your maximum bid</label>
      <div className="mt-1 flex gap-2">
        <div className={cn("flex min-h-11 min-w-0 flex-1 items-center rounded-md border-2 px-2", bad ? "border-foreground" : "border-border focus-within:border-foreground")}><span className="mr-1 text-muted-foreground">{currency}</span><input id={id} inputMode="numeric" value={text} onChange={(e) => { setText(e.target.value); setSaved(null); }} aria-invalid={bad} aria-describedby={`${id}-h`} className="w-full min-w-0 bg-transparent text-base tabular-nums text-foreground focus-visible:outline-none" /></div>
        <button type="submit" className={cn("min-h-11 shrink-0 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Save max</button>
      </div>
      <p id={`${id}-h`} className={cn("mt-1.5 text-xs", bad ? "font-semibold text-foreground" : "text-muted-foreground")} aria-live="polite">{bad ? `Enter ${currency}${minimum.toLocaleString("en-US")} or more.` : saved !== null ? `Max set at ${currency}${saved.toLocaleString("en-US")}. We bid only as much as needed.` : `We bid for you, only as much as needed, up to your max. Minimum ${currency}${minimum.toLocaleString("en-US")}.`}</p>
    </form>
  );
});
ProxyBidRow.displayName = "ProxyBidRow";

export { ProxyBidRow };
