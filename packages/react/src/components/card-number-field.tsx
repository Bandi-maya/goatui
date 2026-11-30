"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export type CardBrand = "visa" | "mastercard" | "rupay" | "amex" | "unknown";

export interface CardNumberFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  onChange?: (value: string, brand: CardBrand, valid: boolean) => void;
}

function detectBrand(digits: string): CardBrand {
  if (/^4/.test(digits)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "mastercard";
  if(/^(60|65|81|82|508)/.test(digits)) return "rupay";
  if (/^3[47]/.test(digits)) return "amex";
  return "unknown";
}

function luhnOk(digits: string) {
  if (digits.length < 13) return false;
  let sum = 0;
  let dbl = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i]);
    if (dbl) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

function formatCard(digits: string) {
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

const BRAND_LABEL: Record<CardBrand, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  rupay: "RuPay",
  amex: "Amex",
  unknown: "Card",
};

const CardNumberField = React.forwardRef<HTMLDivElement, CardNumberFieldProps>(
  ({ className, label = "Card number", onChange, ...props }, ref) => {
    const [raw, setRaw] = React.useState("");
    const digits = raw.replace(/\D/g, "").slice(0, 19);
    const brand = detectBrand(digits);
    const valid = luhnOk(digits);
    const touched = digits.length > 0;
    const invalid = digits.length >= 13 && !valid;
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <label className="block">
          <span className="block text-[11px] font-medium text-muted-foreground">{label}</span>
          <span className="mt-1 flex items-center gap-2 rounded-md border border-border bg-background px-2 py-1.5 focus-within:border-primary">
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
            <input
              inputMode="numeric"
              autoComplete="cc-number"
              aria-label={label}
              aria-invalid={invalid}
              placeholder="1234 5678 9012 3456"
              value={formatCard(digits)}
              onChange={(e) => {
                setRaw(e.target.value);
                const d = e.target.value.replace(/\D/g, "").slice(0, 19);
                onChange?.(d, detectBrand(d), luhnOk(d));
              }}
              className="min-w-0 flex-1 bg-transparent font-mono text-sm tabular-nums text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            {valid ? <CheckIcon className="h-4 w-4 shrink-0 text-success" aria-hidden /> : null}
          </span>
        </label>
        <p className="mt-1.5 text-[11px]">
          {valid ? (
            <span className="font-medium text-success">{BRAND_LABEL[brand]} looks good</span>
          ) : invalid ? (
            <span role="alert" className="text-destructive">
              That {BRAND_LABEL[brand]} number does not check out - look for a typo.
            </span>
          ) : touched ? (
            <span className="text-muted-foreground">{BRAND_LABEL[brand]}</span>
          ) : (
            <span className="text-muted-foreground">We detect the card brand as you type.</span>
          )}
        </p>
      </div>
    );
  }
);
CardNumberField.displayName = "CardNumberField";

export { CardNumberField };
