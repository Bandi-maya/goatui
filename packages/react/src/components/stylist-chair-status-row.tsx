"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ChairState = "free" | "cutting" | "break" | "off";

export interface StylistChairStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  chair?: string;
  stylist?: string;
  state?: ChairState;
  detail?: string;
}

const META: Record<ChairState, { label: string; tone: string }> = {
  free: { label: "Free now", tone: "bg-success/10 text-success" },
  cutting: { label: "Cutting", tone: "bg-primary/10 text-primary" },
  break: { label: "On break", tone: "bg-warning/10 text-warning" },
  off: { label: "Off today", tone: "bg-muted text-muted-foreground" },
};

/** Stylist chair status row: one chair with its stylist and live state. */
export const StylistChairStatusRow = React.forwardRef<HTMLDivElement, StylistChairStatusRowProps>(function StylistChairStatusRow(
  { className, chair = "Chair 2", stylist = "Imran Qureshi", state = "cutting", detail = "Fade and beard trim, about 15 min left", ...props }, ref
) {
  const m = META[state];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-14 shrink-0 text-xs font-semibold text-muted-foreground">{chair}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{stylist}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", m.tone)}>{m.label}</span>
    </div>
  );
});
