"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Input } from "./input";
import { Label } from "./label";

export interface CurrencyOption {
  code: string; // e.g. "INR"
  symbol: string; // e.g. "Rs."
}

export interface CurrencyInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  currencies?: CurrencyOption[];
  defaultCurrency?: string;
  defaultValue?: number | null;
  onChange?: (amount: number | null, currency: string) => void;
  label?: string;
  min?: number;
}

const DEFAULT_CURRENCIES: CurrencyOption[] = [
  { code: "INR", symbol: "\u20B9" },
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "\u20AC" },
  { code: "GBP", symbol: "\u00A3" },
];

const group = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const CurrencyInput = React.forwardRef<HTMLDivElement, CurrencyInputProps>(
  ({ className, currencies = DEFAULT_CURRENCIES, defaultCurrency = "INR", defaultValue = null, onChange, label = "Amount", min = 0, ...props }, ref) => {
    const [code, setCode] = React.useState(defaultCurrency);
    const [raw, setRaw] = React.useState(defaultValue !== null ? String(defaultValue) : "");
    const [focused, setFocused] = React.useState(false);
    const id = React.useId();
    const currency = currencies.find((c) => c.code === code) ?? currencies[0];

    const emit = (v: string, cur: string) => {
      const n = v === "" ? null : Number(v);
      onChange?.(n, cur);
    };
    const onText = (v: string) => {
      const clean = v.replace(/[^\d]/g, "").slice(0, 10);
      setRaw(clean);
      emit(clean, code);
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <Label htmlFor={`${id}-amt`}>{label}</Label>
        <div className="mt-1.5 flex gap-2">
          <select
            aria-label="Currency"
            value={code}
            onChange={(e) => { setCode(e.target.value); emit(raw, e.target.value); }}
            className="h-10 w-24 shrink-0 rounded-md border border-border bg-background px-2 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.symbol} {c.code}
              </option>
            ))}
          </select>
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
              {currency.symbol}
            </span>
            <Input
              id={`${id}-amt`}
              inputMode="numeric"
              value={focused ? raw : raw ? group(raw) : ""}
              onChange={(e) => onText(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="0"
              className="pl-9 text-right tabular-nums"
              aria-label={`${label} in ${currency.code}`}
            />
          </div>
        </div>
        {min > 0 && raw !== "" && Number(raw) < min && (
          <p className="mt-1.5 text-[11px] text-destructive" role="alert">
            Minimum is {currency.symbol}{group(String(min))}
          </p>
        )}
      </div>
    );
  }
);
CurrencyInput.displayName = "CurrencyInput";

export { CurrencyInput };
