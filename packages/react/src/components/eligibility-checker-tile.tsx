"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Rough eligibility: monthly income and obligations in, eligible loan amount out. */
export interface EligibilityCheckerTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCheck"> {
  defaultIncome?: number;
  defaultObligations?: number;
  onCheck?: (income: number, obligations: number) => void;
}

export const EligibilityCheckerTile = React.forwardRef<HTMLDivElement, EligibilityCheckerTileProps>(
  function EligibilityCheckerTile(
    { className, defaultIncome = 120000, defaultObligations = 18000, onCheck, ...props },
    ref
  ) {
    const [income, setIncome] = React.useState(defaultIncome);
    const [obligations, setObligations] = React.useState(defaultObligations);
    const [checked, setChecked] = React.useState(false);
    const eligible = Math.max(0, (income - obligations) * 0.5 * 60);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">How much can you borrow?</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="text-xs text-muted-foreground">
            Monthly income (Rs)
            <input
              type="number"
              value={income}
              onChange={(e) => {
                setIncome(Math.max(0, Number(e.target.value) || 0));
                setChecked(false);
              }}
              className="mt-1 w-full rounded-md border border-border bg-transparent px-2 py-1.5 text-sm text-foreground tabular-nums"
            />
          </label>
          <label className="text-xs text-muted-foreground">
            Existing EMIs (Rs)
            <input
              type="number"
              value={obligations}
              onChange={(e) => {
                setObligations(Math.max(0, Number(e.target.value) || 0));
                setChecked(false);
              }}
              className="mt-1 w-full rounded-md border border-border bg-transparent px-2 py-1.5 text-sm text-foreground tabular-nums"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={() => {
            setChecked(true);
            onCheck?.(income, obligations);
          }}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
        >
          Check eligibility
        </button>
        {checked ? (
          <p className="mt-3 border-t border-dashed border-border pt-2 text-sm text-foreground" role="status">
            Roughly <span className="font-medium tabular-nums">Rs {Math.round(eligible).toLocaleString("en-IN")}</span>{" "}
            over 5 years, before credit checks.
          </p>
        ) : (
          <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
            Assumes half your free income goes to the EMI. Indicative, not an offer.
          </p>
        )}
      </div>
    );
  }
);

export default EligibilityCheckerTile;
