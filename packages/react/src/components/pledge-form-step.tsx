"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, pillButton, useControllable } from "../lib/np-utils";

export interface PledgeDetails {
  name: string;
  email: string;
  amount: string;
}

export interface PledgeFormStepProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "children" | "onChange" | "defaultValue" | "onSubmit"> {
  step?: number;
  totalSteps?: number;
  value?: PledgeDetails;
  defaultValue?: PledgeDetails;
  onValueChange?: (value: PledgeDetails) => void;
  onNext?: (value: PledgeDetails) => void;
}

const EMPTY: PledgeDetails = { name: "", email: "", amount: "" };
const field = cn("mt-1 block min-h-11 w-full rounded-xl border bg-secondary px-3 text-sm font-normal text-secondary-foreground", focusRing);

/** A pledge form step. Shows an error for each field after the first submit try. */
const PledgeFormStep = React.forwardRef<HTMLFormElement, PledgeFormStepProps>(({ step = 1, totalSteps = 2, value, defaultValue = EMPTY, onValueChange, onNext, className, ...props }, ref) => {
  const [v, setV] = useControllable(value, defaultValue, onValueChange);
  const [tried, setTried] = React.useState(false);
  const errs = {
    name: v.name.trim() ? "" : "Enter your name",
    email: /^\S+@\S+\.\S+$/.test(v.email) ? "" : "Enter a valid email",
    amount: Number(v.amount) > 0 ? "" : "Enter an amount above 0",
  };
  const bad = Object.values(errs).some(Boolean);
  const row = (k: keyof PledgeDetails, label: string, type: string) => (
    <label className="mt-3 block text-sm font-bold">{label}
      <input type={type} value={v[k]} aria-invalid={tried && errs[k] ? true : undefined} aria-describedby={tried && errs[k] ? `pledge-${k}` : undefined} onChange={(e) => setV({ ...v, [k]: e.target.value })} className={cn(field, tried && errs[k] ? "border-destructive" : "border-border")} />
      {tried && errs[k] ? <span id={`pledge-${k}`} className="text-xs font-normal text-destructive">{errs[k]}</span> : null}
    </label>
  );
  return (
    <form ref={ref} noValidate aria-label="Pledge" onSubmit={(e) => { e.preventDefault(); setTried(true); if (!bad) onNext?.(v); }} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
      <span className="text-xs text-muted-foreground">Step {step} of {totalSteps}</span>
      <strong className="block text-sm">Your pledge</strong>
      {row("name", "Full name", "text")}
      {row("email", "Email", "email")}
      {row("amount", "Pledge amount", "number")}
      <button type="submit" className={cn(pillButton, "mt-4 w-full bg-primary text-primary-foreground")}>Next</button>
    </form>
  );
});
PledgeFormStep.displayName = "PledgeFormStep";

export { PledgeFormStep };
