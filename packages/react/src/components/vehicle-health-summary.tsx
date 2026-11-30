"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/auto-utils";

export interface VehicleHealthItem {
  id: string;
  label: string;
  status: "ok" | "warn" | "alert";
  detail?: string;
}

export interface VehicleHealthSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  items: readonly VehicleHealthItem[];
  title?: string;
}

const WORD = { ok: "OK", warn: "Check soon", alert: "Needs attention" } as const;
const TONE = { ok: "text-success", warn: "text-warning", alert: "text-destructive" } as const;

/** System checks with an overall line. Status is always written out, not only coloured. */
const VehicleHealthSummary = React.forwardRef<HTMLDivElement, VehicleHealthSummaryProps>(({ items, title = "Vehicle health", className, ...props }, ref) => {
  const alerts = items.filter((i) => i.status === "alert").length;
  const warns = items.filter((i) => i.status === "warn").length;
  const overall = alerts ? `${alerts} need${alerts === 1 ? "s" : ""} attention` : warns ? `${warns} to check soon` : "All systems OK";
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">{title}</strong>
        <span role="status" className={cn("text-xs font-semibold", alerts ? TONE.alert : warns ? TONE.warn : TONE.ok)}>{overall}</span>
      </div>
      <ul className="mt-3 divide-y divide-border">
        {items.map((i) => (
          <li key={i.id} className="flex items-center justify-between gap-3 py-2 text-sm">
            <span className="min-w-0">
              <span className="block truncate">{i.label}</span>
              {i.detail ? <span className="block truncate text-xs text-muted-foreground">{i.detail}</span> : null}
            </span>
            <span className={cn("shrink-0 text-xs font-semibold", TONE[i.status])}>{WORD[i.status]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
VehicleHealthSummary.displayName = "VehicleHealthSummary";

export { VehicleHealthSummary };
