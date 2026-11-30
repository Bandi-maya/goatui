"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoWifiIcon } from "./bento-shared";

export interface BroadbandBillBentoProps extends React.ComponentPropsWithoutRef<"section"> {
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
  healthTitle?: string;
  rows?: { label: string; value: string }[];
  healthNote?: string;
}

/** Broadband bill bento: plan and due header, monthly data bar and connection health. */
const BroadbandBillBento = React.forwardRef<HTMLElement, BroadbandBillBentoProps>(
  (
    {
      headerIcon = <BentoWifiIcon size={18} />,
      title = "100 Mbps fibre, ₹707 due Dec 1",
      subtitle = "ACT Fibernet, autopay off since the double charge",
      actionLabel = "Pay now",
      onAction,
      dataTitle = "Data this month",
      dataUsed = "612 of 1,000 GB",
      dataPct = 61,
      dataNote = "Speed drops to 5 Mbps after the cap",
      healthTitle = "Connection health",
      rows = [
        { label: "Router uptime", value: "19 days" },
        { label: "Last outage", value: "Nov 9, 40 min" },
        { label: "Speed test today", value: "94 Mbps down" },
      ],
      healthNote = "Router behind the TV heats up, keep it uncovered",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Broadband bill" {...props}>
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
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{healthTitle}</span>
        <div className="mt-2.5 space-y-1.5">
          {rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{row.label}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{row.value}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">{healthNote}</p>
      </div>
    </section>
  )
);
BroadbandBillBento.displayName = "BroadbandBillBento";

export { BroadbandBillBento };
