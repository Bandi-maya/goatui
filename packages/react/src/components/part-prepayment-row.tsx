"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PrepayEffect = "reduce-emi" | "reduce-tenure";

/** Record a part-prepayment and pick what it should do to the loan. */
export interface PartPrepaymentRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  defaultAmount?: number;
  emiNowLabel?: string;
  tenureNowLabel?: string;
  onApply?: (amount: number, effect: PrepayEffect) => void;
}

export const PartPrepaymentRow = React.forwardRef<HTMLDivElement, PartPrepaymentRowProps>(
  function PartPrepaymentRow(
    {
      className,
      defaultAmount = 100000,
      emiNowLabel = "Rs 24,300",
      tenureNowLabel = "15 years left",
      onApply,
      ...props
    },
    ref
  ) {
    const [amount, setAmount] = React.useState(defaultAmount);
    const [effect, setEffect] = React.useState<PrepayEffect>("reduce-tenure");
    const [applied, setApplied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Part-prepay this loan</p>
        {applied ? (
          <p className="mt-3 text-sm text-foreground" role="status">
            Rs {amount.toLocaleString("en-IN")} scheduled against principal.{" "}
            {effect === "reduce-tenure" ? "Tenure shortens, EMI stays " + emiNowLabel + "." : "EMI drops, tenure stays " + tenureNowLabel + "."}
          </p>
        ) : (
          <>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Rs</span>
              <input
                type="number"
                min={1000}
                step={5000}
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
                aria-label="Prepayment amount"
                className="w-32 rounded-md border border-border bg-transparent px-2 py-1.5 text-sm text-foreground tabular-nums"
              />
              <span className="text-xs text-muted-foreground">straight against principal</span>
            </div>
            <div role="radiogroup" aria-label="Effect of prepayment" className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                role="radio"
                aria-checked={effect === "reduce-tenure"}
                onClick={() => setEffect("reduce-tenure")}
                className={cn(
                  "rounded-md border p-2.5 text-left transition-colors",
                  effect === "reduce-tenure" ? "border-primary bg-primary/10" : "border-border bg-transparent hover:border-primary/50"
                )}
              >
                <span className="block text-sm font-medium text-foreground">Reduce tenure</span>
                <span className="block text-xs text-muted-foreground">EMI stays {emiNowLabel}, finish sooner</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={effect === "reduce-emi"}
                onClick={() => setEffect("reduce-emi")}
                className={cn(
                  "rounded-md border p-2.5 text-left transition-colors",
                  effect === "reduce-emi" ? "border-primary bg-primary/10" : "border-border bg-transparent hover:border-primary/50"
                )}
              >
                <span className="block text-sm font-medium text-foreground">Reduce EMI</span>
                <span className="block text-xs text-muted-foreground">Same {tenureNowLabel}, smaller monthly</span>
              </button>
            </div>
            <button
              type="button"
              disabled={amount < 1000}
              onClick={() => {
                setApplied(true);
                onApply?.(amount, effect);
              }}
              className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-40"
            >
              Apply prepayment
            </button>
          </>
        )}
      </div>
    );
  }
);

export default PartPrepaymentRow;
