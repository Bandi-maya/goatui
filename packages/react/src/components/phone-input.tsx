"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Input } from "./input";
import { Label } from "./label";

export interface PhoneCountry {
  code: string; // e.g. "IN"
  name: string;
  dial: string; // e.g. "+91"
}

export interface PhoneInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  countries?: PhoneCountry[];
  defaultCountry?: string; // country code
  defaultValue?: string; // national number
  onChange?: (e164: string) => void;
  label?: string;
}

const DEFAULT_COUNTRIES: PhoneCountry[] = [
  { code: "IN", name: "India", dial: "+91" },
  { code: "US", name: "United States", dial: "+1" },
  { code: "GB", name: "United Kingdom", dial: "+44" },
  { code: "AE", name: "UAE", dial: "+971" },
  { code: "SG", name: "Singapore", dial: "+65" },
];

const PhoneInput = React.forwardRef<HTMLDivElement, PhoneInputProps>(
  ({ className, countries = DEFAULT_COUNTRIES, defaultCountry = "IN", defaultValue = "", onChange, label = "Phone number", ...props }, ref) => {
    const [countryCode, setCountryCode] = React.useState(defaultCountry);
    const [number, setNumber] = React.useState(defaultValue);
    const id = React.useId();
    const country = countries.find((c) => c.code === countryCode) ?? countries[0];

    const emit = (dial: string, num: string) => onChange?.(num ? `${dial}${num}` : "");
    const onNumber = (v: string) => {
      const clean = v.replace(/[^\d]/g, "").slice(0, 12);
      setNumber(clean);
      emit(country.dial, clean);
    };
    const onCountry = (code: string) => {
      setCountryCode(code);
      const c = countries.find((x) => x.code === code) ?? countries[0];
      emit(c.dial, number);
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <Label htmlFor={`${id}-num`}>{label}</Label>
        <div className="mt-1.5 flex gap-2">
          <select
            aria-label="Country"
            value={countryCode}
            onChange={(e) => onCountry(e.target.value)}
            className="h-10 w-28 shrink-0 rounded-md border border-border bg-background px-2 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} {c.dial}
              </option>
            ))}
          </select>
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm tabular-nums text-muted-foreground">
              {country.dial}
            </span>
            <Input
              id={`${id}-num`}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              value={number}
              onChange={(e) => onNumber(e.target.value)}
              placeholder="98765 43210"
              className="pl-12 tabular-nums"
            />
          </div>
        </div>
        <p className="mt-1.5 text-[11px] text-muted-foreground" aria-live="polite">
          {number ? `${country.dial}${number}` : `${country.name} numbers only need the local digits`}
        </p>
      </div>
    );
  }
);
PhoneInput.displayName = "PhoneInput";

export { PhoneInput };
