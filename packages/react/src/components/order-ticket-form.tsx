"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";

export type OrderSide = "buy" | "sell";
export type OrderType = "market" | "limit";

export interface OrderTicketFormProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  asset?: string;
  marketPrice?: number;
  currency?: string;
  onSubmit?: (order: { side: OrderSide; type: OrderType; qty: number; price: number; total: number }) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const OrderTicketForm = React.forwardRef<HTMLDivElement, OrderTicketFormProps>(
  ({ asset = "BTC", marketPrice = 6912500, currency = "₹", onSubmit, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [side, setSide] = React.useState<OrderSide>("buy");
    const [type, setType] = React.useState<OrderType>("market");
    const [qty, setQty] = React.useState("0.001");
    const [limit, setLimit] = React.useState(String(marketPrice));
    const qtyNum = Number(qty) || 0;
    const price = type === "market" ? marketPrice : Number(limit) || 0;
    const total = qtyNum * price;

    const seg = (active: boolean, sideColor?: boolean) =>
      cn(
        "flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors",
        active
          ? sideColor
            ? side === "buy"
              ? "bg-success/15 text-success"
              : "bg-destructive/15 text-destructive"
            : "bg-card text-foreground shadow-sm"
          : "text-muted-foreground hover:text-foreground"
      );

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="flex gap-1 rounded-xl bg-muted p-1" role="radiogroup" aria-label="Order side">
          <button type="button" role="radio" aria-checked={side === "buy"} onClick={() => setSide("buy")} className={seg(side === "buy", true)}>Buy</button>
          <button type="button" role="radio" aria-checked={side === "sell"} onClick={() => setSide("sell")} className={seg(side === "sell", true)}>Sell</button>
        </div>
        <div className="mt-2 flex gap-1 rounded-xl bg-muted p-1" role="radiogroup" aria-label="Order type">
          <button type="button" role="radio" aria-checked={type === "market"} onClick={() => setType("market")} className={seg(type === "market")}>Market</button>
          <button type="button" role="radio" aria-checked={type === "limit"} onClick={() => setType("limit")} className={seg(type === "limit")}>Limit</button>
        </div>
        <label className="mt-3 block">
          <span className="text-[11px] text-muted-foreground">Quantity ({asset})</span>
          <input
            type="text"
            inputMode="decimal"
            value={qty}
            aria-label={`Quantity in ${asset}`}
            onChange={(e) => setQty(e.target.value.replace(/[^0-9.]/g, ""))}
            className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold tabular-nums outline-none focus:border-primary"
          />
        </label>
        {type === "limit" && (
          <motion.label initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-2 block overflow-hidden">
            <span className="text-[11px] text-muted-foreground">Limit price</span>
            <input
              type="text"
              inputMode="decimal"
              value={limit}
              aria-label="Limit price"
              onChange={(e) => setLimit(e.target.value.replace(/[^0-9.]/g, ""))}
              className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold tabular-nums outline-none focus:border-primary"
            />
          </motion.label>
        )}
        <div className="mt-3 flex items-center justify-between rounded-xl bg-muted px-3 py-2">
          <span className="text-[11px] text-muted-foreground">{type === "market" ? "Est. total" : "Total"}</span>
          <motion.span key={Math.round(total)} initial={reduce ? false : { opacity: 0.5 }} animate={{ opacity: 1 }} className="text-sm font-bold tabular-nums">
            {currency}{total.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </motion.span>
        </div>
        <Button
          className="mt-3 w-full"
          variant={side === "sell" ? "destructive" : "default"}
          disabled={qtyNum <= 0 || (type === "limit" && price <= 0)}
          onClick={() => onSubmit?.({ side, type, qty: qtyNum, price, total })}
        >
          {side === "buy" ? `Buy ${asset}` : `Sell ${asset}`}
        </Button>
      </div>
    );
  }
);
OrderTicketForm.displayName = "OrderTicketForm";

export { OrderTicketForm };
