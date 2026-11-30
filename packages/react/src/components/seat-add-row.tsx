"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface SeatAddRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSubmit"> {
  /** Controlled email text. */
  email: string;
  onEmailChange: (value: string) => void;
  /** Called with the trimmed email when valid. */
  onAdd: (email: string) => void;
  seatsUsed: number;
  seatsTotal: number;
  /** Price of one extra seat per period. Shown when the plan is full. */
  extraSeatPrice?: number;
  period?: string;
  error?: string | null;
  currency?: string;
  locale?: string;
}

/** Invite a member by email with a seat count. When full it says an extra seat is billed. */
export const SeatAddRow = React.forwardRef<HTMLFormElement, SeatAddRowProps>(({ email, onEmailChange, onAdd, seatsUsed, seatsTotal, extraSeatPrice, period = "month", error, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const id = React.useId();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const full = seatsUsed >= seatsTotal;
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (valid) onAdd(email.trim()); };
  return (
    <form ref={ref} onSubmit={submit} aria-label={label ?? "Add a member"} className={cn("box-border grid w-full max-w-md gap-1.5", className)} {...(props as React.FormHTMLAttributes<HTMLFormElement>)}>
      <div className="flex items-baseline justify-between gap-2"><label htmlFor={id} className="text-xs font-semibold text-foreground">Add a member</label><span className="text-xs tabular-nums text-muted-foreground">{seatsUsed} of {seatsTotal} seats used</span></div>
      <div className="flex gap-2"><input id={id} type="email" value={email} autoComplete="off" aria-invalid={error ? true : undefined} aria-describedby={`${id}-msg`} placeholder="name@company.com" onChange={(e) => onEmailChange(e.target.value)} className="box-border h-9 min-w-0 flex-1 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><button type="submit" disabled={!valid} className="h-9 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground active:scale-95 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Add</button></div>
      <p id={`${id}-msg`} role={error ? "alert" : "status"} className={cn("m-0 min-h-4 text-xs", error ? "text-destructive" : "text-muted-foreground")}>{error ?? (full ? (extraSeatPrice !== undefined ? `All seats are used. An extra seat adds ${money(extraSeatPrice, currency, locale)} per ${period}.` : "All seats are used.") : "")}</p>
    </form>
  );
});
SeatAddRow.displayName = "SeatAddRow";
