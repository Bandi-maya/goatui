"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ForeclosureCharge {
  label: string;
  amountLabel: string;
}

/** What it costs to close the loan today, line by line. */
export interface ForeclosureQuoteRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRequest"> {
  charges?: ForeclosureCharge[];
  totalLabel?: string;
  validTillLabel?: string;
  onRequest?: () => void;
}

export const ForeclosureQuoteRow = React.forwardRef<HTMLDivElement, ForeclosureQuoteRowProps>(
  function ForeclosureQuoteRow(
    {
      className,
      charges = [
        { label: "Principal outstanding", amountLabel: "Rs 31,90,000" },
        { label: "Interest till today", amountLabel: "Rs 8,420" },
        { label: "Foreclosure charge", amountLabel: "Rs 0" },
      ],
      totalLabel = "Rs 31,98,420",
      validTillLabel = "5 Dec 2026",
      onRequest,
      ...props
    },
    ref
  ) {
    const [requested, setRequested] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Close this loan today</p>
        <ul className="mt-3 space-y-1">
          {charges.map((c) => (
            <li key={c.label} className="flex items-baseline justify-between gap-2 text-sm">
              <span className="text-muted-foreground">{c.label}</span>
              <span className="text-foreground tabular-nums">{c.amountLabel}</span>
            </li>
          ))}
          <li className="flex items-baseline justify-between gap-2 border-t border-border pt-1.5 text-sm font-medium">
            <span className="text-foreground">Total to foreclose</span>
            <span className="text-foreground tabular-nums">{totalLabel}</span>
          </li>
        </ul>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-2">
          <p className="text-xs text-muted-foreground tabular-nums">Quote valid till {validTillLabel}</p>
          <button
            type="button"
            disabled={requested}
            onClick={() => {
              setRequested(true);
              onRequest?.();
            }}
            className="ml-auto shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-40"
          >
            {requested ? "Letter requested" : "Get foreclosure letter"}
          </button>
        </div>
      </div>
    );
  }
);

export default ForeclosureQuoteRow;
