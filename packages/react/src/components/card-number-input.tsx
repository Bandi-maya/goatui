"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CardBrand = "visa" | "mastercard" | "amex" | "unknown";

/** Detects the card brand from the leading digits. */
export function detectCardBrand(digits: string): CardBrand {
  if (/^4/.test(digits)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "mastercard";
  if (/^3[47]/.test(digits)) return "amex";
  return "unknown";
}

/** Luhn checksum. */
export function luhnValid(digits: string): boolean {
  if (digits.length < 12) return false;
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return sum % 10 === 0;
}

export function formatCardNumber(digits: string, brand: CardBrand = detectCardBrand(digits)): string {
  const groups = brand === "amex" ? [4, 6, 5] : [4, 4, 4, 4, 3];
  const out: string[] = [];
  let i = 0;
  for (const g of groups) {
    if (i >= digits.length) break;
    out.push(digits.slice(i, i + g));
    i += g;
  }
  return out.join(" ");
}

export interface CardNumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type"> {
  /** Digits only. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (digits: string, info: { brand: CardBrand; valid: boolean }) => void;
}

const BRAND_LABEL: Record<CardBrand, string> = { visa: "Visa", mastercard: "Mastercard", amex: "Amex", unknown: "" };

/** Card number field. Groups digits as you type, detects the brand and checks the Luhn sum when the field is complete. */
const CardNumberInput = React.forwardRef<HTMLInputElement, CardNumberInputProps>(({ value, defaultValue = "", onValueChange, className, onBlur, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const [touched, setTouched] = React.useState(false);
  const digits = value ?? inner;
  const brand = detectCardBrand(digits);
  const max = brand === "amex" ? 15 : 16;
  const valid = luhnValid(digits);
  const invalid = touched && digits.length > 0 && !valid;
  return (
    <div className={cn("relative w-full max-w-sm", className)}>
      <input
        ref={ref}
        type="text"
        inputMode="numeric"
        autoComplete="cc-number"
        aria-invalid={invalid || undefined}
        value={formatCardNumber(digits, brand)}
        placeholder="1234 5678 9012 3456"
        onChange={(e) => {
          const d = e.target.value.replace(/\D/g, "").slice(0, max);
          if (value === undefined) setInner(d);
          onValueChange?.(d, { brand: detectCardBrand(d), valid: luhnValid(d) });
        }}
        onBlur={(e) => {
          setTouched(true);
          onBlur?.(e);
        }}
        className={cn("h-11 w-full rounded-xl border bg-background pl-3 pr-20 font-mono text-sm tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", invalid ? "border-destructive" : "border-input")}
        {...props}
      />
      <span aria-live="polite" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground">
        {BRAND_LABEL[brand]}
      </span>
    </div>
  );
});
CardNumberInput.displayName = "CardNumberInput";
export { CardNumberInput };
