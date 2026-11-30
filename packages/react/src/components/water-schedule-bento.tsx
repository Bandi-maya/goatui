"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoDropletIcon } from "./bento-shared";

export interface SupplyDay {
  d: string;
  on: boolean;
}

export interface WaterScheduleBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  weekTitle?: string;
  supplyDays?: SupplyDay[];
  weekNote?: string;
  tankTitle?: string;
  /** 0-100. */
  tankLevel?: number;
  tankNote?: string;
}

/** Water schedule bento: supply days, dry-day warning and overhead tank level. */
const WaterScheduleBento = React.forwardRef<HTMLElement, WaterScheduleBentoProps>(
  (
    {
      headerIcon = <BentoDropletIcon size={18} />,
      title = "Supply 6 to 8 AM, Mon Wed Fri",
      subtitle = "Overhead tank fills in about 40 minutes",
      badge = "Next: tomorrow",
      weekTitle = "This week",
      supplyDays = [
        { d: "Mon", on: true },
        { d: "Wed", on: true },
        { d: "Fri", on: true },
        { d: "Sun", on: false },
      ],
      weekNote = "Sunday is a dry day, plan the wash accordingly",
      tankTitle = "Tank level",
      tankLevel = 72,
      tankNote = "Enough for two days of normal use",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Water schedule" {...props}>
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

      <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{weekTitle}</span>
        <div className="mt-2.5 flex gap-2">
          {supplyDays.map((s) => (
            <span
              key={s.d}
              className={cn(
                "flex-1 rounded-md border px-2 py-2 text-center text-[11px] font-semibold",
                s.on ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground line-through"
              )}
            >
              {s.d}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">{weekNote}</p>
      </div>

      <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{tankTitle}</span>
          <span className="text-xs font-bold tabular-nums text-foreground">{tankLevel}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, Math.max(0, tankLevel))}%` }} />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">{tankNote}</p>
      </div>
    </section>
  )
);
WaterScheduleBento.displayName = "WaterScheduleBento";

export { WaterScheduleBento };
