"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoPhoneIcon } from "./bento-shared";

export interface PrepaidPlanBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  dataTitle?: string;
  dataUsed?: string;
  /** 0-100. */
  dataPct?: number;
  dataNote?: string;
  mathTitle?: string;
  rows?: { label: string; value: string }[];
  mathNote?: string;
}

/** Prepaid plan bento: mobile pack status, today's data bar and plan math. */
const PrepaidPlanBento = React.forwardRef<HTMLElement, PrepaidPlanBentoProps>(
  (
    {
      headerIcon = <BentoPhoneIcon size={18} />,
      title = "₹299 pack, 11 days left",
      subtitle = "2 GB a day, unlimited calls, 100 SMS",
      actionLabel = "Recharge",
      onAction,
      dataTitle = "Today's data",
      dataUsed = "1.1 of 2 GB",
      dataPct = 55,
      dataNote = "Resets at midnight, unused data lapses",
      mathTitle = "Plan math",
      rows = [
        { label: "Per day cost", value: "about ₹10" },
        { label: "Data this cycle", value: "58 GB total" },
        { label: "Next pack suggestion", value: "₹359, 28 days" },
      ],
      mathNote = "Set the recharge reminder two days early",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Prepaid plan" {...props}>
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
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{dataTitle}</span>
          <span className="text-xs font-bold tabular-nums text-foreground">{dataUsed}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, Math.max(0, dataPct))}%` }} />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">{dataNote}</p>
      </div>

      <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{mathTitle}</span>
        <div className="mt-2.5 space-y-1.5">
          {rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{row.label}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{row.value}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">{mathNote}</p>
      </div>
    </section>
  )
);
PrepaidPlanBento.displayName = "PrepaidPlanBento";

export { PrepaidPlanBento };
