"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BankTransferDetails {
  bank: string;
  accountName: string;
  accountNumber: string;
  ifsc: string;
  reference: string;
}

export interface BankTransferCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  details?: BankTransferDetails;
  amount?: number;
  currency?: string;
  eta?: string;
}

const DEFAULT_DETAILS: BankTransferDetails = {
  bank: "HDFC Bank",
  accountName: "Goat Commerce Pvt Ltd",
  accountNumber: "5010 0488 2213",
  ifsc: "HDFC0001234",
  reference: "GC-20261129-418",
};

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const BankTransferCard = React.forwardRef<HTMLDivElement, BankTransferCardProps>(
  (
    {
      className,
      details = DEFAULT_DETAILS,
      amount = 5499,
      currency = "Rs ",
      eta = "Order ships after the transfer clears, usually within one business day.",
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = React.useState(false);
    const text = [details.accountName, details.accountNumber, details.ifsc, details.reference].join(" ");
    const copy = () => {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        void navigator.clipboard.writeText(text).catch(() => {});
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    };
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">Bank transfer</h3>
          <span className="rounded-full bg-warning/10 px-2 py-0.5 text-[11px] font-medium text-warning">Manual</span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Transfer <span className="font-semibold tabular-nums text-foreground">{format(amount, currency)}</span> to:
        </p>
        <dl className="mt-2 space-y-1.5">
          {(
            [
              ["Bank", details.bank],
              ["Account name", details.accountName],
              ["Account number", details.accountNumber],
              ["IFSC", details.ifsc],
              ["Reference", details.reference],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-3 text-sm">
              <dt className="shrink-0 text-xs text-muted-foreground">{k}</dt>
              <dd className="min-w-0 truncate tabular-nums text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-border pt-3">
          <p className="min-w-0 flex-1 text-[11px] text-muted-foreground">{eta}</p>
          <button
            type="button"
            onClick={copy}
            className={cn(
              "shrink-0 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors",
              copied ? "border-success bg-success/10 text-success" : "border-border text-foreground hover:bg-muted"
            )}
          >
            {copied ? "Copied" : "Copy details"}
          </button>
        </div>
      </div>
    );
  }
);
BankTransferCard.displayName = "BankTransferCard";

export { BankTransferCard };
