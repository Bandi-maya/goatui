"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, pillButton, useControllable } from "../lib/mkt-utils";

export interface VinLookupFieldProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "children" | "onChange" | "defaultValue" | "onSubmit"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with a well-formed VIN. */
  onLookup?: (vin: string) => void;
}

const VIN = /^[A-HJ-NPR-Z0-9]{17}$/;

/** A VIN field. It uppercases input and checks the format: 17 characters, no I, O or Q. It does not check the VIN check digit. */
const VinLookupField = React.forwardRef<HTMLFormElement, VinLookupFieldProps>(({ value, defaultValue = "", onValueChange, onLookup, className, ...props }, ref) => {
  const [vin, setVin] = useControllable(value, defaultValue, onValueChange);
  const [tried, setTried] = React.useState(false);
  const ok = VIN.test(vin);
  const err = vin.length === 0 ? "Enter the 17-character VIN" : vin.length !== 17 ? `${vin.length} of 17 characters` : !ok ? "VINs do not use the letters I, O or Q" : "";
  const id = React.useId();
  return (
    <form ref={ref} noValidate aria-label="VIN lookup" onSubmit={(e) => { e.preventDefault(); setTried(true); if (ok) onLookup?.(vin); }} className={cn("w-full max-w-[420px]", className)} {...props}>
      <label htmlFor={id} className="text-sm font-bold">VIN</label>
      <div className="mt-1 flex gap-2">
        <input id={id} value={vin} maxLength={17} autoCapitalize="characters" spellCheck={false} aria-invalid={tried && err ? true : undefined} aria-describedby={`${id}-e`} onChange={(e) => setVin(e.target.value.toUpperCase().replace(/\s/g, ""))} className={cn("min-h-11 min-w-0 flex-1 rounded-xl border bg-secondary px-3 font-mono text-sm tracking-wider text-secondary-foreground", tried && err ? "border-destructive" : "border-border", focusRing)} />
        <button type="submit" className={cn(pillButton, "bg-primary text-primary-foreground")}>Look up</button>
      </div>
      <p id={`${id}-e`} role="status" className="mt-1 min-h-4 text-xs text-destructive">{tried && err ? err : ""}</p>
    </form>
  );
});
VinLookupField.displayName = "VinLookupField";

export { VinLookupField };
