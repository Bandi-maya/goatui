"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TasteAxis { id: string; name: string; /** 0 to 5. */ value: number }
export interface TasteProfileGaugeProps extends Base {
  axes: TasteAxis[];
}

/** Bars for taste axes such as sweetness, acidity and body, each 0 to 5 and written as "3 of 5". */
export const TasteProfileGauge = React.forwardRef<HTMLDivElement, TasteProfileGaugeProps>(({ axes, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? "Taste profile"} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
    {axes.map((a) => { const v = Math.min(5, Math.max(0, Math.round(a.value))); return (
      <div key={a.id} className="flex items-center gap-2"><span className="w-20 shrink-0 truncate text-xs font-medium text-foreground">{a.name}</span>
        <span className="h-2 w-0 min-w-0 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden><span className="block h-full rounded-full bg-primary" style={{ width: `${v * 20}%` }} /></span>
        <span className="w-10 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{v} of 5</span></div>); })}
  </div>
));
TasteProfileGauge.displayName = "TasteProfileGauge";
