"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoCheckCircleIcon } from "./bento-shared";

export interface StatusService {
  name: string;
  uptime: string;
  /** Indices (of 45 days) with an incident. */
  bad?: number[];
}

export interface StatusBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  services?: StatusService[];
  /** Days per strip. Default 45. */
  daysCount?: number;
  title?: string;
  updatedLabel?: string;
  healthIcon?: React.ReactNode;
  healthTitle?: string;
  healthText?: string;
}

function UptimeStrip({ bad = [], daysCount }: { bad?: number[]; daysCount: number }) {
  return (
    <span className="flex flex-1 items-stretch gap-px" aria-hidden>
      {Array.from({ length: daysCount }).map((_, i) => (
        <span key={i} className={cn("w-full rounded-[1px]", bad.includes(i) ? "bg-destructive/70" : "bg-primary/60")} />
      ))}
    </span>
  );
}

/** Status bento: per-service uptime strips plus an overall health tile. */
const StatusBento = React.forwardRef<HTMLElement, StatusBentoProps>(
  (
    {
      services = [
        { name: "API", uptime: "99.99%", bad: [41] },
        { name: "Dashboard", uptime: "99.95%", bad: [12, 63] },
        { name: "Webhooks", uptime: "100%", bad: [] },
      ],
      daysCount = 45,
      title = "Uptime, last 45 days",
      updatedLabel = "updated 2 min ago",
      healthIcon = <BentoCheckCircleIcon size={18} />,
      healthTitle = "All systems operational",
      healthText = "No incidents in 9 days",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("w-full max-w-2xl select-none", className)} aria-label="System status" {...props}>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
        <div className={cn(BENTO_TILE, "flex flex-col gap-2.5 p-3.5")}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">{title}</span>
            <span className="shrink-0 text-[10px] text-muted-foreground">{updatedLabel}</span>
          </div>
          {services.map((s) => (
            <div key={s.name} className="flex items-center gap-2.5">
              <span className="w-20 shrink-0 truncate text-[11px] font-medium text-foreground">{s.name}</span>
              <span className="flex h-4 min-w-0 flex-1">
                <UptimeStrip bad={s.bad} daysCount={daysCount} />
              </span>
              <span className="w-12 shrink-0 text-right text-[10px] font-semibold tabular-nums text-muted-foreground">{s.uptime}</span>
            </div>
          ))}
        </div>
        <div className={cn(BENTO_TILE, "flex flex-col items-center justify-center gap-1.5 p-4 text-center sm:w-44")}>
          {healthIcon && <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">{healthIcon}</span>}
          <span className="text-xs font-bold text-foreground">{healthTitle}</span>
          <span className="text-[10px] text-muted-foreground">{healthText}</span>
        </div>
      </div>
    </section>
  )
);
StatusBento.displayName = "StatusBento";

export { StatusBento };
