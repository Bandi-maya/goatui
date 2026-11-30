"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DownloadIcon } from "../lib/icons";

export interface ShippingLabelCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onBuy"> {
  orderLabel?: string;
  carrier?: string;
  service?: string;
  trackingCode?: string;
  cost?: number;
  currency?: string;
  bought?: boolean;
  onBuy?: () => void;
  onPrint?: () => void;
}

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const ShippingLabelCard = React.forwardRef<HTMLDivElement, ShippingLabelCardProps>(
  (
    {
      className,
      orderLabel = "Order #1048 - 0.6 kg",
      carrier = "Delhivery",
      service = "Surface express, 2-3 days",
      trackingCode = "DLV48291037IN",
      cost = 86,
      currency = "Rs ",
      bought = false,
      onBuy,
      onPrint,
      ...props
    },
    ref
  ) => {
    const [purchased, setPurchased] = React.useState(bought);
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
          <h3 className="font-serif text-lg text-foreground">Shipping label</h3>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-medium",
              purchased ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {purchased ? "Ready" : "Not bought"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{orderLabel}</p>
        <dl className="mt-2 space-y-1.5">
          {(
            [
              ["Carrier", carrier],
              ["Service", service],
              ...(purchased ? [["Tracking", trackingCode] as const] : []),
              ["Label cost", format(cost, currency)],
            ] as readonly (readonly [string, string])[]
          ).map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-3 text-sm">
              <dt className="shrink-0 text-xs text-muted-foreground">{k}</dt>
              <dd className="min-w-0 truncate tabular-nums text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 border-t border-dashed border-border pt-3">
          {purchased ? (
            <button
              type="button"
              onClick={onPrint}
              className="flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <DownloadIcon className="h-3.5 w-3.5" aria-hidden />
              Print label
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setPurchased(true);
                onBuy?.();
              }}
              className="w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Buy label - {format(cost, currency)}
            </button>
          )}
        </div>
      </div>
    );
  }
);
ShippingLabelCard.displayName = "ShippingLabelCard";

export { ShippingLabelCard };
