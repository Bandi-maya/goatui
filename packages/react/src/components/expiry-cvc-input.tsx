"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface ExpiryCvcValue {
  /** "MM/YY" while typing. */
  expiry: string;
  cvc: string;
}

export interface ExpiryCvcInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: ExpiryCvcValue;
  defaultValue?: ExpiryCvcValue;
  onValueChange?: (value: ExpiryCvcValue) => void;
  /** 3 for most cards, 4 for Amex. */
  cvcLength?: 3 | 4;
  /** Date used to decide whether the card is expired. Defaults to now. */
  now?: Date;
}

/** True when "MM/YY" is a real month that is not before the current month. */
export function isExpiryValid(expiry: string, now: Date = new Date()): boolean {
  const m = /^(\d{2})\/(\d{2})$/.exec(expiry);
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

const formatExpiry = (raw: string) => {
  const d = raw.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

/** Expiry date and security code side by side. Marks an invalid or expired date once it is fully typed. */
const ExpiryCvcInput = React.forwardRef<HTMLDivElement, ExpiryCvcInputProps>(({ value, defaultValue, onValueChange, cvcLength = 3, now, className, ...props }, ref) => {
  const [v, setV] = useControllable<ExpiryCvcValue>(value, defaultValue ?? { expiry: "", cvc: "" }, onValueChange);
  const bad = v.expiry.length === 5 && !isExpiryValid(v.expiry, now);
  const base = "h-11 w-full rounded-xl border bg-background px-3 font-mono text-sm tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("grid w-full max-w-sm grid-cols-2 gap-3", className)} {...props}>
      <input
        inputMode="numeric"
        autoComplete="cc-exp"
        aria-label="Expiry date"
        placeholder="MM/YY"
        aria-invalid={bad || undefined}
        value={v.expiry}
        onChange={(e) => {
          const prev = v.expiry;
          const next = e.target.value.length < prev.length && prev.endsWith("/") ? e.target.value.replace(/\D/g, "").slice(0, 1) : formatExpiry(e.target.value);
          setV({ ...v, expiry: next });
        }}
        className={cn(base, bad ? "border-destructive" : "border-input")}
      />
      <input
        inputMode="numeric"
        autoComplete="cc-csc"
        aria-label="Security code"
        placeholder={"\u2022".repeat(cvcLength)}
        value={v.cvc}
        onChange={(e) => setV({ ...v, cvc: e.target.value.replace(/\D/g, "").slice(0, cvcLength) })}
        className={cn(base, "border-input")}
      />
    </div>
  );
});
ExpiryCvcInput.displayName = "ExpiryCvcInput";
export { ExpiryCvcInput };
