"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type KitCondition = "ready" | "needs-charge" | "needs-repair";

export interface EquipmentKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  model?: string;
  lastTested?: string;
  condition?: KitCondition;
}

const META: Record<KitCondition, { label: string; tone: string }> = {
  ready: { label: "Ready", tone: "bg-success/10 text-success" },
  "needs-charge": { label: "Needs charge", tone: "bg-warning/10 text-warning" },
  "needs-repair": { label: "Needs repair", tone: "bg-destructive/10 text-destructive" },
};

/** Equipment kit row: one piece of recording gear with model, last test and condition. */
export const EquipmentKitRow = React.forwardRef<HTMLDivElement, EquipmentKitRowProps>(function EquipmentKitRow(
  { className, item = "Field recorder", model = "Zoom H5 with two XLR mics", lastTested = "tested 2 Dec", condition = "needs-charge", ...props }, ref
) {
  const m = META[condition];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{model} · {lastTested}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", m.tone)}>{m.label}</span>
    </div>
  );
});
