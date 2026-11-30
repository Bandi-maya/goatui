"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WaterDamageIndicatorRowProps extends Base {
  state: "triggered" | "clear" | "unchecked";
}

/** Water damage indicator row. Says Triggered, Not triggered or Not checked. */
export const WaterDamageIndicatorRow = React.forwardRef<HTMLDivElement, WaterDamageIndicatorRowProps>(({ state, className, label, ...props }, ref) => {
  const names = { triggered: "Triggered", clear: "Not triggered", unchecked: "Not checked" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 w-0 min-w-0 flex-1 text-sm font-semibold text-foreground">{label ?? "Water damage indicator"}</p>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", state === "triggered" ? "bg-destructive/15" : state === "clear" ? "bg-success/15" : "bg-muted")}>{names[state]}</span>
    </div>
  );
});
WaterDamageIndicatorRow.displayName = "WaterDamageIndicatorRow";
