"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export type RefundStage = "requested" | "processed" | "credited";

export interface RefundStatusCardProps extends React.HTMLAttributes<HTMLDivElement> {
  amount?: number;
  currency?: string;
  invoiceLabel?: string;
  stage?: RefundStage;
  etaLabel?: string;
}

const STAGES: { id: RefundStage; label: string }[] = [
  { id: "requested", label: "Requested" },
  { id: "processed", label: "Processed" },
  { id: "credited", label: "Credited" },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const RefundStatusCard = React.forwardRef<HTMLDivElement, RefundStatusCardProps>(
  (
    {
      className,
      amount = 1450,
      currency = "Rs ",
      invoiceLabel = "INV-2026-1091",
      stage = "processed",
      etaLabel = "Banks usually take 5-7 business days.",
      ...props
    },
    ref
  ) => {
    const stageIndex = STAGES.findIndex((s) => s.id === stage);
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
          <h3 className="font-serif text-lg text-foreground">
            Refund of <span className="tabular-nums">{format(amount, currency)}</span>
          </h3>
          <span className="text-[11px] tabular-nums text-muted-foreground">{invoiceLabel}</span>
        </div>
        <ol className="mt-3 flex items-center gap-2">
          {STAGES.map((s, i) => {
            const done = i <= stageIndex;
            return (
              <React.Fragment key={s.id}>
                {i > 0 ? (
                  <span
                    aria-hidden
                    className={cn("h-px flex-1", i <= stageIndex ? "bg-success" : "bg-border")}
                  />
                ) : null}
                <li className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border",
                      done ? "border-success bg-success/10 text-success" : "border-border text-muted-foreground"
                    )}
                  >
                    {done ? <CheckIcon className="h-3 w-3" aria-hidden /> : <span className="h-1 w-1 rounded-full bg-current" />}
                  </span>
                  <span className={cn("text-[11px]", done ? "font-medium text-foreground" : "text-muted-foreground")}>
                    {s.label}
                  </span>
                </li>
              </React.Fragment>
            );
          })}
        </ol>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-[11px] text-muted-foreground">
          {etaLabel}
        </p>
      </div>
    );
  }
);
RefundStatusCard.displayName = "RefundStatusCard";

export { RefundStatusCard };
