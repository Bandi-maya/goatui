"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryAmendRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fee to change the sailing. Zero reads No fee. */
  changeFee: number;
  /** Refund on cancelling, set by the operator. */
  refund: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Text about the cutoff, for example Free changes until 24 h before. */
  cutoff?: string;
  /** Called when Change sailing is pressed. */
  onChangeSailing?: () => void;
  /** Called when cancelling is confirmed. */
  onCancel?: () => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** An amend or cancel row. A Change sailing button with its fee, and a Cancel booking button that asks again in words (Cancel and refund $62.00?) with Confirm cancel and Keep booking. After confirming it reads Booking cancelled. Fees and refund are props, nothing is calculated. */
const FerryAmendRow = React.forwardRef<HTMLDivElement, FerryAmendRowProps>(({ changeFee, refund, currency = "$", cutoff, onChangeSailing, onCancel, className, ...props }, ref) => {
  const [step, setStep] = React.useState<"idle" | "ask" | "done">("idle");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", step === "done" ? "border-destructive" : "border-border", className)} {...props}>
      {cutoff && <p className="mb-2 break-words text-xs text-muted-foreground">{cutoff}</p>}
      {step !== "done" && <div className="flex flex-wrap gap-2"><button type="button" onClick={onChangeSailing} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Change sailing, {changeFee === 0 ? "no fee" : money(changeFee, currency)}</button>{step === "idle" && <button type="button" onClick={() => setStep("ask")} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Cancel booking</button>}</div>}
      {step === "ask" && <div className="mt-2"><p role="status" className="text-sm font-semibold text-foreground">Cancel and refund {money(refund, currency)}?</p><div className="mt-1 flex flex-wrap gap-2"><button type="button" onClick={() => { setStep("done"); onCancel?.(); }} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Confirm cancel</button><button type="button" onClick={() => setStep("idle")} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Keep booking</button></div></div>}
      {step === "done" && <p role="status" className="text-sm font-semibold text-foreground">Booking cancelled, refund {money(refund, currency)}</p>}
    </div>
  );
});
FerryAmendRow.displayName = "FerryAmendRow";

export { FerryAmendRow };
