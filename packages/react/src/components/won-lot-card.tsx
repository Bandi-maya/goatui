"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WonLotCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  lotNumber: string;
  title: string;
  hammer: number;
  /** Total with premium and tax. */
  total: number;
  /** Payment due text, for example Pay by Fri 6 Dec. */
  payBy: string;
  /** Collection text. */
  collection?: string;
  currency?: string;
  onPay?: () => void;
  onViewInvoice?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** The card shown after you win. A filled tick and Won, the lot and its hammer price, the total due and when, collection note, and Pay now and View invoice buttons. */
const WonLotCard = React.forwardRef<HTMLElement, WonLotCardProps>(({ lotNumber, title, hammer, total, payBy, collection, currency = "$", onPay, onViewInvoice, className, ...props }, ref) => {
  const f = (n: number) => `${currency}${n.toLocaleString("en-US", Number.isInteger(n) ? undefined : { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return (
    <article ref={ref} className={cn("w-full max-w-sm rounded-md border-2 border-foreground bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-2"><span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background"><svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg></span><p className="text-lg font-semibold text-foreground">You won</p></div>
      <p className="mt-2 break-words text-sm font-semibold text-foreground">Lot {lotNumber}: {title}</p>
      <p className="text-sm text-muted-foreground">Hammer price {f(hammer)}</p>
      <div className="mt-2 rounded-md border border-border p-2"><div className="flex items-baseline justify-between"><p className="text-sm text-foreground">Total due</p><p className="text-xl font-semibold tabular-nums text-foreground">{f(total)}</p></div><p className="text-xs text-muted-foreground">{payBy}</p></div>
      {collection && <p className="mt-2 text-xs text-muted-foreground">{collection}</p>}
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onPay} className={cn("min-h-11 flex-1 rounded-md border-2 border-foreground bg-foreground text-sm font-semibold text-background", focus)}>Pay now</button>
        <button type="button" onClick={onViewInvoice} className={cn("min-h-11 flex-1 rounded-md border-2 border-foreground text-sm font-semibold text-foreground", focus)}>View invoice</button>
      </div>
    </article>
  );
});
WonLotCard.displayName = "WonLotCard";

export { WonLotCard };
