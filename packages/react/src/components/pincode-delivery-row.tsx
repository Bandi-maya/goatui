"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PincodeDeliveryRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "onSubmit"> {
  /** Controlled pincode text. */
  pincode: string;
  onPincodeChange: (value: string) => void;
  /** Called with the pincode when it has `length` digits and Check is pressed. */
  onCheck: (pincode: string) => void;
  /** Digits in a valid pincode. Default 6. */
  length?: number;
  /** Result text such as "Delivery by Tue, Dec 3". */
  result?: string | null;
  /** Error text, shown instead of the result. */
  error?: string | null;
  loading?: boolean;
}

/** Pincode input with a Check button and a delivery estimate line. */
export const PincodeDeliveryRow = React.forwardRef<HTMLDivElement, PincodeDeliveryRowProps>(({ pincode, onPincodeChange, onCheck, length = 6, result, error, loading, className, label, ...props }, ref) => {
  const id = React.useId();
  const valid = pincode.length === length;
  const submit = () => { if (valid && !loading) onCheck(pincode); };
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-sm gap-1.5", className)} {...props}>
      <label htmlFor={id} className="text-xs font-semibold text-foreground">{label ?? "Delivery estimate"}</label>
      <div className="flex gap-2">
        <input id={id} inputMode="numeric" autoComplete="postal-code" maxLength={length} value={pincode} aria-invalid={error ? true : undefined} aria-describedby={`${id}-msg`} placeholder={`${length} digit pincode`} onChange={(e) => onPincodeChange(e.target.value.replace(/\D/g, "").slice(0, length))} onKeyDown={(e) => { if (e.key === "Enter") submit(); }} className="box-border h-9 min-w-0 flex-1 rounded-md border border-border bg-background px-3 text-sm tabular-nums text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <button type="button" disabled={!valid || loading} onClick={submit} className="h-9 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 motion-reduce:active:scale-100">{loading ? "Checking" : "Check"}</button>
      </div>
      <p id={`${id}-msg`} role="status" className={cn("m-0 min-h-4 text-xs", error ? "text-destructive" : "text-success")}>{error ?? result ?? ""}</p>
    </div>
  );
});
PincodeDeliveryRow.displayName = "PincodeDeliveryRow";
