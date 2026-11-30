"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE } from "./bento-shared";

export interface DuesBreakup {
  label: string;
  amount: string;
}

export interface DuesMonth {
  m: string;
  paid: boolean;
}

export interface SocietyDuesBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  coversTitle?: string;
  breakup?: DuesBreakup[];
  coversNote?: string;
  recordTitle?: string;
  history?: DuesMonth[];
  recordNote?: string;
}

/** Society dues bento: maintenance due header, cost breakup and payment record. */
const SocietyDuesBento = React.forwardRef<HTMLElement, SocietyDuesBentoProps>(
  (
    {
      headerIcon,
      title = "November maintenance due: ₹4,850",
      subtitle = "Flat B-1204, due by the 10th, late fee after",
      badge = "6 days left",
      coversTitle = "What it covers",
      breakup = [
        { label: "Housekeeping and security", amount: "₹2,900" },
        { label: "Water and STP", amount: "₹1,150" },
        { label: "Sinking fund", amount: "₹800" },
      ],
      coversNote = "Lift AMC is billed separately in March",
      recordTitle = "Recent record",
      history = [
        { m: "Aug", paid: true },
        { m: "Sep", paid: true },
        { m: "Oct", paid: true },
        { m: "Nov", paid: false },
      ],
      recordNote = "Three months on time, November open",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Society dues" {...props}>
      <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
        <div className="flex min-w-0 items-center gap-3">
          {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">{title}</span>
            <span className="block truncate text-[11px] text-muted-foreground">{subtitle}</span>
          </span>
        </div>
        {badge && <span className="shrink-0 rounded-full bg-destructive/10 px-2.5 py-1 text-[10px] font-bold text-destructive">{badge}</span>}
      </div>

      <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{coversTitle}</span>
        <div className="mt-2.5 space-y-1.5">
          {breakup.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{row.label}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{row.amount}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">{coversNote}</p>
      </div>

      <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{recordTitle}</span>
        <div className="mt-2.5 flex gap-2">
          {history.map((d) => (
            <span
              key={d.m}
              className={cn(
                "flex-1 rounded-md border px-2 py-2 text-center text-[11px] font-semibold",
                d.paid ? "border-primary/40 bg-primary/10 text-primary" : "border-destructive/40 bg-destructive/10 text-destructive"
              )}
            >
              {d.m}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">{recordNote}</p>
      </div>
    </section>
  )
);
SocietyDuesBento.displayName = "SocietyDuesBento";

export { SocietyDuesBento };
