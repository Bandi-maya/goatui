"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PlantingMonth { month: string; /** "sow", "plant", "harvest" or none. */ action?: "sow" | "plant" | "harvest" }
export interface PlantingCalendarStripProps extends Base {
  crop: string;
  /** Twelve months, passed in so the strip works in any locale. */
  months: PlantingMonth[];
}

const ACT = { sow: "Sow", plant: "Plant", harvest: "Harvest" } as const;
const ACT_CLS = { sow: "bg-primary/20", plant: "bg-primary/50", harvest: "bg-primary" } as const;

/** Twelve month strip showing when to sow, plant and harvest a crop. Each month names its action, color only supports it. */
export const PlantingCalendarStrip = React.forwardRef<HTMLDivElement, PlantingCalendarStripProps>(({ crop, months, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-sm font-semibold text-foreground">{label ?? crop}</p>
    <ul className="m-0 mt-2 grid list-none grid-cols-6 gap-1 p-0">
      {months.map((m) => <li key={m.month} className={cn("rounded-md px-1 py-1 text-center", m.action ? ACT_CLS[m.action] : "bg-muted")} aria-label={`${m.month}: ${m.action ? ACT[m.action] : "Nothing"}`}><span className="block text-[11px] font-semibold text-foreground">{m.month}</span><span className="block h-3 text-[9px] leading-3 text-foreground">{m.action ? ACT[m.action] : ""}</span></li>)}
    </ul>
  </div>
));
PlantingCalendarStrip.displayName = "PlantingCalendarStrip";
