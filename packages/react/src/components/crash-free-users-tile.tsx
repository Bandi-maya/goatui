"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CrashFreeUsersTileProps extends Base {
  /** Crash-free users percent, for example 99.4. */
  percent: number;
  /** Target percent, default 99. */
  target?: number;
  /** Change versus the last version, in points. */
  delta?: number;
}

/** Crash-free users tile. Says Above target or Below target in words. */
export const CrashFreeUsersTile = React.forwardRef<HTMLDivElement, CrashFreeUsersTileProps>(({ percent, target = 99, delta, className, label, ...props }, ref) => {
  const ok = percent >= target;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Crash-free users"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{percent.toFixed(1)}%</p>
      <p className={cn("m-0 text-xs tabular-nums", ok ? "text-muted-foreground" : "font-semibold text-destructive")}>{ok ? "Above" : "Below"} target {target}%{delta !== undefined ? ` \u00b7 ${delta >= 0 ? "+" : "\u2212"}${Math.abs(delta).toFixed(1)} pts` : ""}</p>
    </div>
  );
});
CrashFreeUsersTile.displayName = "CrashFreeUsersTile";
