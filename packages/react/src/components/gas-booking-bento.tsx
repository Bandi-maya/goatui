"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoFlameIcon } from "./bento-shared";

export interface RefillMonth {
  m: string;
  d: number;
}

export interface GasBookingBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  chartTitle?: string;
  refillMonths?: RefillMonth[];
  chartNote?: string;
  lastTitle?: string;
  lastPrice?: string;
  lastPriceNote?: string;
  subsidyText?: string;
  deliveryNote?: string;
}

/** Gas booking bento: LPG cylinder status, days-per-cylinder chart and last refill details. */
const GasBookingBento = React.forwardRef<HTMLElement, GasBookingBentoProps>(
  (
    {
      headerIcon = <BentoFlameIcon size={18} />,
      title = "Cylinder delivered 24 days ago",
      subtitle = "Usual gap is 34 to 41 days, so booking opens soon",
      actionLabel = "Book refill",
      onAction,
      chartTitle = "Days per cylinder",
      refillMonths = [
        { m: "Jul", d: 34 },
        { m: "Aug", d: 41 },
        { m: "Sep", d: 36 },
        { m: "Oct", d: 38 },
      ],
      chartNote = "August ran long, guests for a week",
      lastTitle = "Last refill",
      lastPrice = "₹903",
      lastPriceNote = "paid on delivery",
      subsidyText = "Subsidy of ₹79 credited Nov 6",
      deliveryNote = "Delivery usually lands two days after booking",
      className,
      ...props
    },
    ref
  ) => {
    const maxD = Math.max(...refillMonths.map((r) => r.d), 1);
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Gas booking" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{title}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{subtitle}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onAction}
            className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground transition-transform active:scale-95"
          >
            {actionLabel}
          </button>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{chartTitle}</span>
          <div className="mt-3 flex h-20 items-end gap-3">
            {refillMonths.map((r) => (
              <span key={r.m} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                <span className="w-full rounded-sm bg-primary/70" style={{ height: `${Math.round((r.d / maxD) * 64)}px` }} />
                <span className="text-[9px] font-semibold text-muted-foreground">{r.m}</span>
              </span>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground">{chartNote}</p>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{lastTitle}</span>
          <p className="mt-2 text-sm font-bold tabular-nums text-foreground">
            {lastPrice} <span className="text-[10px] font-medium text-muted-foreground">{lastPriceNote}</span>
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">{subsidyText}</p>
          <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">{deliveryNote}</p>
        </div>
      </section>
    );
  }
);
GasBookingBento.displayName = "GasBookingBento";

export { GasBookingBento };
