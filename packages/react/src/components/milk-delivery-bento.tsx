"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoDropletIcon } from "./bento-shared";

export interface MilkDay {
  d: string;
  l: number;
}

export interface MilkDeliveryBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  chartTitle?: string;
  week?: MilkDay[];
  chartNote?: string;
  monthTitle?: string;
  /** Multiplier applied to the week total for the "month so far" litres. Default 4. */
  monthFactor?: number;
  monthNote?: string;
  settleNote?: string;
  pauseNote?: string;
}

/** Milk delivery bento: daily delivery status, weekly litres chart and month totals. */
const MilkDeliveryBento = React.forwardRef<HTMLElement, MilkDeliveryBentoProps>(
  (
    {
      headerIcon = <BentoDropletIcon size={18} />,
      title = "Nandini at the door by 6 AM",
      subtitle = "Blue packet, one and a half litres on most days",
      badge = "Paused: Dec 24 to 26",
      chartTitle = "This week, litres",
      week = [
        { d: "Mon", l: 1.5 },
        { d: "Tue", l: 1 },
        { d: "Wed", l: 1.5 },
        { d: "Thu", l: 1 },
        { d: "Fri", l: 2 },
        { d: "Sat", l: 2 },
        { d: "Sun", l: 1 },
      ],
      chartNote = "Weekends go up, curd for both days",
      monthTitle = "Month so far",
      monthFactor = 4,
      monthNote = "about ₹2,640 at ₹66 a litre",
      settleNote = "Milkman settles on the 1st, cash or UPI",
      pauseNote = "Tell him a day ahead to pause, not the same morning",
      className,
      ...props
    },
    ref
  ) => {
    const maxL = Math.max(...week.map((m) => m.l), 0.1);
    const total = week.reduce((a, m) => a + m.l, 0);
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Milk delivery" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{title}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{subtitle}</span>
            </span>
          </div>
          {badge && <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-foreground">{badge}</span>}
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{chartTitle}</span>
          <div className="mt-3 flex h-20 items-end gap-2">
            {week.map((m) => (
              <span key={m.d} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                <span className="w-full rounded-sm bg-primary/70" style={{ height: `${Math.round((m.l / maxL) * 64)}px` }} />
                <span className="text-[9px] font-semibold text-muted-foreground">{m.d}</span>
              </span>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground">{chartNote}</p>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{monthTitle}</span>
          <p className="mt-2 text-sm font-bold tabular-nums text-foreground">
            {total * monthFactor} L <span className="text-[10px] font-medium text-muted-foreground">{monthNote}</span>
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">{settleNote}</p>
          <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">{pauseNote}</p>
        </div>
      </section>
    );
  }
);
MilkDeliveryBento.displayName = "MilkDeliveryBento";

export { MilkDeliveryBento };
