"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Fine {
  reason: string;
  amount: string;
}

/** The fines list, all in good humour. */
export interface ClubFinesRowProps extends React.HTMLAttributes<HTMLDivElement> {
  fines?: Fine[];
  pot?: string;
  potAfter?: string;
}

export const ClubFinesRow = React.forwardRef<HTMLDivElement, ClubFinesRowProps>(
  function ClubFinesRow(
    {
      className,
      fines = [
        { reason: "late to the meet", amount: "50p" },
        { reason: "phone rings during the team talk", amount: "£1" },
        { reason: "claims a goal that went in off their shin", amount: "£1" },
      ],
      pot = "£23.50",
      potAfter = "£24.00",
      ...props
    },
    ref
  ) {
    const [added, setAdded] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">The fines list</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium tabular-nums text-success">
            pot: {added ? potAfter : pot}
          </span>
        </div>
        <ul className="mt-2 space-y-1">
          {fines.map((f) => (
            <li key={f.reason} className="flex items-center justify-between gap-2 text-xs">
              <span className="text-foreground">{f.reason}</span>
              <span className="tabular-nums text-muted-foreground">{f.amount}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-pressed={added}
          onClick={() => setAdded((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            added ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {added ? "Fined: late again" : "Own up to a fine"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {added
            ? "Honesty noted; the treasurer adds it to the sheet."
            : "The pot pays for the Christmas social, so really you're doing everyone a favour."}
        </p>
      </div>
    );
  }
);

export default ClubFinesRow;
