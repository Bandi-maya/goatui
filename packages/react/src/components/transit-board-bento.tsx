"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoArrowRightIcon, BentoCheckCircleIcon, BentoLocationIcon } from "./bento-shared";

export interface Departure {
  line: string;
  dest: string;
  mins: number;
  crowd?: string;
  /** First listed line style is primary; set true to force the muted style. */
  muted?: boolean;
}

export interface TransitBoardBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  stopIcon?: React.ReactNode;
  stopLabel?: string;
  stopDetail?: string;
  departures?: Departure[];
  boardTitle?: string;
  liveLabel?: string;
  serviceTitle?: string;
  serviceOk?: string;
  serviceDetail?: string;
  balanceTitle?: string;
  balance?: string;
  topUpLabel?: string;
  onTopUp?: () => void;
}

/** Transit board bento: saved-stop header, live departures list, service status and card balance. */
const TransitBoardBento = React.forwardRef<HTMLElement, TransitBoardBentoProps>(
  (
    {
      stopIcon = <BentoLocationIcon size={18} />,
      stopLabel = "Majestic · Platform 2",
      stopDetail = "Saved stop · 6 min walk away",
      departures = [
        { line: "PURPLE", dest: "Whitefield (Kadugodi)", mins: 4, crowd: "Seats likely" },
        { line: "PURPLE", dest: "Challaghatta", mins: 9, crowd: "Standing" },
        { line: "GREEN", dest: "Madavara", mins: 13, crowd: "Seats likely", muted: true },
        { line: "GREEN", dest: "Silk Institute", mins: 21, crowd: "Packed", muted: true },
      ],
      boardTitle = "Next departures",
      liveLabel = "Live",
      serviceTitle = "Service",
      serviceOk = "All lines normal",
      serviceDetail = "Trains every 6-8 min until 23:00.",
      balanceTitle = "Card balance",
      balance = "₹342",
      topUpLabel = "Top up",
      onTopUp,
      className,
      ...props
    },
    ref
  ) => {
    const soonest = departures[0];
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Transit board" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {stopIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{stopIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{stopLabel}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{stopDetail}</span>
            </span>
          </div>
          {soonest && <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold tabular-nums text-primary-foreground">{soonest.mins} min</span>}
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4 sm:col-span-2")}>
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{boardTitle}</span>
            <span className="text-[10px] font-medium text-muted-foreground">{liveLabel}</span>
          </div>
          <ol className="flex flex-col divide-y divide-border">
            {departures.map((d, i) => (
              <li key={d.dest} className="flex items-center gap-3 py-2">
                <span className={cn("shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold", d.muted ? "bg-muted text-foreground" : "bg-primary/10 text-primary")}>{d.line}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-foreground">{d.dest}</span>
                  {d.crowd && <span className="block text-[10px] text-muted-foreground">{d.crowd}</span>}
                </span>
                <span className={cn("shrink-0 text-sm font-bold tabular-nums", i === 0 ? "text-primary" : "text-foreground")}>
                  {d.mins}
                  <span className="text-[9px] font-medium text-muted-foreground"> min</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{serviceTitle}</span>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <BentoCheckCircleIcon size={14} className="text-primary" />
            {serviceOk}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{serviceDetail}</p>
        </div>
        <div className={cn(BENTO_TILE, "flex min-w-0 flex-col justify-between gap-2 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{balanceTitle}</span>
          <p className="text-lg font-bold tabular-nums text-foreground">{balance}</p>
          <button
            type="button"
            onClick={onTopUp}
            className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
          >
            {topUpLabel}
            <BentoArrowRightIcon size={12} />
          </button>
        </div>
      </section>
    );
  }
);
TransitBoardBento.displayName = "TransitBoardBento";

export { TransitBoardBento };
