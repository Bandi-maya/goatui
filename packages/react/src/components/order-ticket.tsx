"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrderTicketOrder {
  symbol: string;
  side: "buy" | "sell";
  quantity: number;
  type: "market" | "limit";
  limitPrice?: number;
}

export interface OrderTicketProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit" | "title"> {
  "aria-label": string;
  title?: string;
  defaultSymbol?: string;
  /** Latest price used for the estimate. */
  lastPrice?: number;
  currency?: string;
  onSubmitOrder?: (order: OrderTicketOrder) => void;
  submitLabel?: string;
}

/** Order ticket: buy/sell radio pills, quantity, market/limit and an estimated total. */
const OrderTicket = React.forwardRef<HTMLElement, OrderTicketProps>(
  ({ className, "aria-label": ariaLabel, title = "Order", defaultSymbol = "", lastPrice, currency = "$", onSubmitOrder, submitLabel, ...props }, ref) => {
    const [symbol, setSymbol] = React.useState(defaultSymbol);
    const [side, setSide] = React.useState<"buy" | "sell">("buy");
    const [qty, setQty] = React.useState(1);
    const [type, setType] = React.useState<"market" | "limit">("market");
    const [limit, setLimit] = React.useState("");
    const [error, setError] = React.useState(false);
    const uid = React.useId();
    const est = qty * (type === "limit" ? Number(limit) || 0 : lastPrice ?? 0);
    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!symbol.trim() || qty <= 0 || (type === "limit" && !(Number(limit) > 0))) {
        setError(true);
        return;
      }
      setError(false);
      onSubmitOrder?.({ symbol: symbol.trim().toUpperCase(), side, quantity: qty, type, limitPrice: type === "limit" ? Number(limit) : undefined });
    };
    const pill = (active: boolean) =>
      cn(
        "min-h-11 flex-1 rounded-xl border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:bg-muted/40"
      );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-sm px-4 py-10 sm:px-6">
          <form onSubmit={submit} noValidate className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <h2 className="text-base font-semibold tracking-tight text-foreground">{title}</h2>
            <div role="radiogroup" aria-label="Side" className="mt-3 flex gap-2">
              <button type="button" role="radio" aria-checked={side === "buy"} onClick={() => setSide("buy")} className={pill(side === "buy")}>Buy</button>
              <button type="button" role="radio" aria-checked={side === "sell"} onClick={() => setSide("sell")} className={pill(side === "sell")}>Sell</button>
            </div>
            <label htmlFor={`${uid}-sym`} className="mt-4 block text-xs font-medium text-muted-foreground">Symbol</label>
            <input
              id={`${uid}-sym`}
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="AAPL"
              aria-invalid={error && !symbol.trim() || undefined}
              className="mt-1 min-h-11 w-full rounded-xl border border-border bg-background px-3 text-sm uppercase tracking-wide text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <label htmlFor={`${uid}-qty`} className="block text-xs font-medium text-muted-foreground">Quantity</label>
                <input
                  id={`${uid}-qty`}
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(0, Number(e.target.value)))}
                  className="mt-1 min-h-11 w-full rounded-xl border border-border bg-background px-3 text-sm tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <span className="block text-xs font-medium text-muted-foreground">Type</span>
                <div role="radiogroup" aria-label="Order type" className="mt-1 flex gap-1">
                  {(["market", "limit"] as const).map((t) => (
                    <button key={t} type="button" role="radio" aria-checked={type === t} onClick={() => setType(t)} className={cn(pill(type === t), "min-h-11 px-2 text-xs")}>
                      {t === "market" ? "Market" : "Limit"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {type === "limit" && (
              <>
                <label htmlFor={`${uid}-limit`} className="mt-3 block text-xs font-medium text-muted-foreground">Limit price</label>
                <input
                  id={`${uid}-limit`}
                  type="number"
                  min={0}
                  step="0.01"
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                  className="mt-1 min-h-11 w-full rounded-xl border border-border bg-background px-3 text-sm tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </>
            )}
            <div aria-live="polite" className="mt-4 flex items-baseline justify-between border-t border-border pt-3 text-sm">
              <span className="text-muted-foreground">Estimated total</span>
              <span className="font-semibold tabular-nums text-foreground">{currency}{est.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            </div>
            {error && (
              <p role="alert" className="mt-2 text-sm text-destructive">
                Enter a symbol{qty <= 0 ? ", a quantity" : ""}{type === "limit" ? " and a limit price" : ""}.
              </p>
            )}
            <button
              type="submit"
              className={cn(
                "mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                side === "buy" ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground"
              )}
            >
              {submitLabel ?? `${side === "buy" ? "Buy" : "Sell"} ${symbol.trim().toUpperCase() || ""}`.trim()}
            </button>
          </form>
        </div>
      </section>
    );
  }
);
OrderTicket.displayName = "OrderTicket";

export { OrderTicket };
