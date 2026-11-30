"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface WarrantyRegistrationCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSubmit"> {
  productName: string;
  /** Warranty length text such as "2 years". */
  coverage: string;
  /** Serial number, controlled. */
  serial: string;
  onSerialChange: (value: string) => void;
  onRegister: (serial: string) => void;
  registered?: boolean;
  /** Text shown once registered, such as "Covered until Dec 3, 2028". */
  registeredNote?: string;
  error?: string | null;
  loading?: boolean;
}

/** Warranty registration with a serial field. Shows a covered state after registering. */
export const WarrantyRegistrationCard = React.forwardRef<HTMLDivElement, WarrantyRegistrationCardProps>(({ productName, coverage, serial, onSerialChange, onRegister, registered, registeredNote, error, loading, className, label, ...props }, ref) => {
  const id = React.useId();
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (serial.trim() && !loading) onRegister(serial.trim()); };
  return (
    <section ref={ref} aria-label={label ?? "Warranty registration"} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><h3 className="m-0 text-sm font-semibold text-foreground">{productName}</h3><span className="text-xs text-muted-foreground">{coverage} warranty</span></div>
      {registered ? <p role="status" className="m-0 text-sm font-medium text-success">{registeredNote ?? "Registered"}</p> : (
        <form onSubmit={submit} className="grid gap-1">
          <label htmlFor={id} className="text-xs font-medium text-muted-foreground">Serial number</label>
          <div className="flex gap-2"><input id={id} value={serial} aria-invalid={error ? true : undefined} aria-describedby={`${id}-err`} autoComplete="off" onChange={(e) => onSerialChange(e.target.value)} className="box-border h-9 min-w-0 flex-1 rounded-md border border-border bg-background px-3 font-mono text-sm uppercase text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><button type="submit" disabled={!serial.trim() || loading} className="h-9 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground active:scale-95 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{loading ? "Registering" : "Register"}</button></div>
          <p id={`${id}-err`} role="alert" className="m-0 min-h-4 text-xs text-destructive">{error ?? ""}</p>
        </form>
      )}
    </section>
  );
});
WarrantyRegistrationCard.displayName = "WarrantyRegistrationCard";
