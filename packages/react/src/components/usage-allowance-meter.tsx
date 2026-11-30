"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface UsageAllowanceMeterProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  used: number;
  allowance: number;
  /** Unit word, for example "GB" or "deliveries". */
  unit: string;
  /** Resets text, for example "Resets Jan 3". */
  resets?: string;
  /** Warn at or above this share of the allowance, 0 to 1. Default 0.8. */
  warnAt?: number;
  onUpgrade?: () => void;
  locale?: string;
}

/** Allowance meter with used and left text. Changes tone near and over the limit and says so in text. */
export const UsageAllowanceMeter = React.forwardRef<HTMLDivElement, UsageAllowanceMeterProps>(({ used, allowance, unit, resets, warnAt = 0.8, onUpgrade, locale = "en-US", className, label, ...props }, ref) => {
  const f = (n: number) => new Intl.NumberFormat(locale).format(n);
  const ratio = allowance > 0 ? used / allowance : 1;
  const over = used > allowance;
  const warn = !over && ratio >= warnAt;
  const pct = Math.round(Math.min(1, Math.max(0, ratio)) * 100);
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-sm gap-1.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><span className="text-sm font-semibold text-foreground">{label ?? "Usage"}</span><span className="text-xs tabular-nums text-muted-foreground"><strong className="text-foreground">{f(used)}</strong> of {f(allowance)} {unit}</span></div>
      <div role="progressbar" aria-label={label ?? "Usage"} aria-valuemin={0} aria-valuemax={allowance} aria-valuenow={Math.min(used, allowance)} aria-valuetext={`${f(used)} of ${f(allowance)} ${unit}`} className="h-2 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none", over ? "bg-destructive" : warn ? "bg-warning" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
      <div className="flex items-center justify-between gap-2 text-xs"><span role="status" className={cn(over ? "font-medium text-destructive" : warn ? "font-medium text-warning" : "text-muted-foreground")}>{over ? `Over by ${f(used - allowance)} ${unit}` : `${f(allowance - used)} ${unit} left${warn ? ", running low" : ""}`}{resets && !over && ` · ${resets}`}</span>{(over || warn) && onUpgrade && <button type="button" onClick={onUpgrade} className="appearance-none rounded border-0 bg-transparent p-0.5 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Upgrade</button>}</div>
    </div>
  );
});
UsageAllowanceMeter.displayName = "UsageAllowanceMeter";
