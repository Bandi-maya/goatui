"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoFlashIcon } from "./bento-shared";

export interface PowerUsageBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  /** Units per day bar values. */
  days?: number[];
  dayLabels?: string[];
  chartTitle?: string;
  drawTitle?: string;
  drawName?: string;
  drawDetail?: string;
  billTitle?: string;
  billDay?: string;
  billDetail?: string;
}

/** Power usage bento: monthly electricity summary, weekly bar chart, biggest draw and bill day. */
const PowerUsageBento = React.forwardRef<HTMLElement, PowerUsageBentoProps>(
  (
    {
      headerIcon = <BentoFlashIcon size={18} />,
      title = "312 units this month",
      subtitle = "About ₹2,180 at the current slab",
      badge = "8% under last month",
      days = [42, 38, 51, 47, 39, 58, 44],
      dayLabels = ["S", "M", "T", "W", "T", "F", "S"],
      chartTitle = "This week, units per day",
      drawTitle = "Biggest draw",
      drawName = "Water heater",
      drawDetail = "31% of use · 20 min mornings",
      billTitle = "Bill day",
      billDay = "5 Dec",
      billDetail = "Auto-pay is on, card ending 4417",
      className,
      ...props
    },
    ref
  ) => {
    const max = Math.max(...days, 1);
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Power usage" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{title}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{subtitle}</span>
            </span>
          </div>
          {badge && <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">{badge}</span>}
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4 sm:col-span-2")}>
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{chartTitle}</span>
            <span className="text-[10px] tabular-nums text-muted-foreground">peak {max}</span>
          </div>
          <div className="mt-3 flex h-20 items-end gap-2">
            {days.map((d, i) => (
              <span key={i} className="flex flex-1 flex-col items-center gap-1">
                <span className={cn("w-full rounded-sm", d === max ? "bg-primary" : "bg-primary/30")} style={{ height: Math.round((d / max) * 52) }} />
                <span className="text-[9px] tabular-nums text-muted-foreground">{dayLabels[i] ?? ""}</span>
              </span>
            ))}
          </div>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{drawTitle}</span>
          <p className="mt-1.5 text-xs font-semibold text-foreground">{drawName}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{drawDetail}</p>
        </div>
        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{billTitle}</span>
          <p className="mt-1.5 text-lg font-bold tabular-nums text-foreground">{billDay}</p>
          <p className="text-[11px] text-muted-foreground">{billDetail}</p>
        </div>
      </section>
    );
  }
);
PowerUsageBento.displayName = "PowerUsageBento";

export { PowerUsageBento };
