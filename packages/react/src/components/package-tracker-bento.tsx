"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoArrowRightIcon, BentoCheckCircleIcon, BentoBoxIcon } from "./bento-shared";

export interface RouteStop {
  label: string;
  where: string;
  time: string;
  done: boolean;
  /** Highlights the stop with a "now" badge. */
  current?: boolean;
}

export interface PackageTrackerBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  arrivalLabel?: string;
  summary?: string;
  trackingId?: string;
  route?: RouteStop[];
  noteTitle?: string;
  note?: string;
  manageTitle?: string;
  manageText?: string;
  manageLabel?: string;
  onManage?: () => void;
}

/** Package tracker bento: shipment header, route checkpoint timeline, delivery note and manage tile. */
const PackageTrackerBento = React.forwardRef<HTMLElement, PackageTrackerBentoProps>(
  (
    {
      headerIcon = <BentoBoxIcon size={18} />,
      arrivalLabel = "Arriving Tuesday, 1 Dec",
      summary = "BlueDart Express · 1.2 kg · Bengaluru to Kochi",
      trackingId = "AWB 7913 4420",
      route = [
        { label: "Label created", where: "Bengaluru", time: "26 Nov, 09:12", done: true },
        { label: "Picked up", where: "Bengaluru hub", time: "26 Nov, 18:40", done: true },
        { label: "In transit", where: "Hyderabad hub", time: "28 Nov, 06:15", done: true, current: true },
        { label: "Out for delivery", where: "Your address", time: "Expected 1 Dec", done: false },
      ],
      noteTitle = "Delivery note",
      note = "Leave at the door and ring the bell twice. The dog is friendly.",
      manageTitle = "Plans change?",
      manageText = "Reschedule or redirect before Monday midnight, no charge.",
      manageLabel = "Manage delivery",
      onManage,
      className,
      ...props
    },
    ref
  ) => {
    const doneCount = route.filter((r) => r.done).length;
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Package tracker" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{arrivalLabel}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{summary}</span>
            </span>
          </div>
          {trackingId && <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground">{trackingId}</span>}
        </div>

        <div className={cn(BENTO_TILE, "p-4 sm:col-span-2")}>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Route</span>
            <span className="text-[10px] font-semibold tabular-nums text-muted-foreground">{doneCount} of {route.length} checkpoints</span>
          </div>
          <ol className="flex flex-col">
            {route.map((stop, i) => (
              <li key={stop.label} className="flex gap-3">
                <span className="flex w-5 shrink-0 flex-col items-center">
                  {stop.done ? (
                    <BentoCheckCircleIcon size={16} className={stop.current ? "text-primary" : "text-muted-foreground"} />
                  ) : (
                    <span className="mt-0.5 h-3.5 w-3.5 rounded-full border-2 border-border bg-background" />
                  )}
                  {i < route.length - 1 && (
                    <span className={cn("w-px flex-1", stop.done && route[i + 1].done ? "bg-primary/40" : "bg-border")} style={{ minHeight: 18 }} />
                  )}
                </span>
                <span className={cn("flex min-w-0 flex-1 items-baseline justify-between gap-2", i < route.length - 1 && "pb-3.5")}>
                  <span className="min-w-0">
                    <span className={cn("block text-xs font-semibold", stop.done ? "text-foreground" : "text-muted-foreground")}>
                      {stop.label}
                      {stop.current && <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-primary">now</span>}
                    </span>
                    <span className="block truncate text-[10px] text-muted-foreground">{stop.where}</span>
                  </span>
                  <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{stop.time}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className={cn(BENTO_TILE, "p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{noteTitle}</span>
          <p className="mt-1.5 text-xs leading-relaxed text-foreground">{note}</p>
        </div>
        <div className={cn(BENTO_TILE, "flex flex-col justify-between gap-2 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{manageTitle}</span>
          <p className="text-xs leading-relaxed text-muted-foreground">{manageText}</p>
          <button
            type="button"
            onClick={onManage}
            className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
          >
            {manageLabel}
            <BentoArrowRightIcon size={12} />
          </button>
        </div>
      </section>
    );
  }
);
PackageTrackerBento.displayName = "PackageTrackerBento";

export { PackageTrackerBento };
