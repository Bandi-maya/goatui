"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

export interface CurrencyRate {
  code: string;
  /** Units of this currency per 1 USD. */
  perUsd: number;
}

export interface CurrencyConverterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  rates?: CurrencyRate[];
  defaultFrom?: string;
  defaultTo?: string;
  defaultAmount?: number;
  rateLabel?: string;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_RATES: CurrencyRate[] = [
  { code: "USD", perUsd: 1 },
  { code: "INR", perUsd: 83.4 },
  { code: "EUR", perUsd: 0.92 },
  { code: "GBP", perUsd: 0.79 },
];

/** Two-currency converter with swap, live result and the applied rate. */
const CurrencyConverter = React.forwardRef<HTMLDivElement, CurrencyConverterProps>(
  ({ rates = DEFAULT_RATES, defaultFrom = "USD", defaultTo = "INR", defaultAmount = 100, rateLabel = "Mid-market rate", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [from, setFrom] = React.useState(defaultFrom);
    const [to, setTo] = React.useState(defaultTo);
    const [amount, setAmount] = React.useState(String(defaultAmount));
    const uid = React.useId();

    const fromRate = rates.find((r) => r.code === from)?.perUsd ?? 1;
    const toRate = rates.find((r) => r.code === to)?.perUsd ?? 1;
    const value = parseFloat(amount);
    const converted = !isNaN(value) ? (value / fromRate) * toRate : 0;
    const unit = toRate / fromRate;

    const selectCls = "h-10 rounded-lg border border-input bg-background px-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <h3 className="text-base font-bold">Convert</h3>
        <div className="mt-3 grid gap-3">
          <div>
            <label htmlFor={`${uid}-amt`} className="mb-1 block text-xs font-semibold text-muted-foreground">
              Amount
            </label>
            <input
              id={`${uid}-amt`}
              value={amount}
              inputMode="decimal"
              onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
              className="h-11 w-full rounded-lg border border-input bg-background px-3 text-lg font-bold tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
            <div>
              <label htmlFor={`${uid}-from`} className="mb-1 block text-xs font-semibold text-muted-foreground">
                From
              </label>
              <select id={`${uid}-from`} value={from} onChange={(e) => setFrom(e.target.value)} className={cn(selectCls, "w-full")}>
                {rates.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.code}
                  </option>
                ))}
              </select>
            </div>
            <motion.button
              type="button"
              aria-label="Swap currencies"
              whileTap={reduce ? undefined : { rotate: 180 }}
              transition={SPRING}
              onClick={() => {
                setFrom(to);
                setTo(from);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <RefreshIcon className="h-4 w-4" />
            </motion.button>
            <div>
              <label htmlFor={`${uid}-to`} className="mb-1 block text-xs font-semibold text-muted-foreground">
                To
              </label>
              <select id={`${uid}-to`} value={to} onChange={(e) => setTo(e.target.value)} className={cn(selectCls, "w-full")}>
                {rates.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.code}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <motion.div key={`${from}-${to}-${converted.toFixed(2)}`} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? { duration: 0 } : SPRING} className="rounded-xl bg-muted/50 p-3 text-center">
            <p className="text-xl font-bold tabular-nums">
              {to} {converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="mt-0.5 text-[11px] tabular-nums text-muted-foreground">
              1 {from} = {unit.toFixed(4)} {to} · {rateLabel}
            </p>
          </motion.div>
        </div>
      </div>
    );
  }
);
CurrencyConverter.displayName = "CurrencyConverter";

export { CurrencyConverter };
