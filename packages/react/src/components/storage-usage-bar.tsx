"use client";

import * as React from "react";
import { Bar, formatBytes, toneText, type Tone } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface StorageUsageBarProps {
  used: number;
  quota: number;
  /** Fraction at which the bar turns to a warning. Default 0.8. */
  warnAt?: number;
  /** Fraction at which it turns critical. Default 0.95. */
  criticalAt?: number;
  /** Shown when the warning level is reached. */
  onUpgrade?: () => void;
  className?: string;
}

/** Storage usage meter. Turns warning and critical with matching words, and offers Upgrade at those levels. */
function StorageUsageBar({ used, quota, warnAt = 0.8, criticalAt = 0.95, onUpgrade, className }: StorageUsageBarProps) {
  const f = quota > 0 ? used / quota : 0;
  const tone: Tone = f >= criticalAt ? "bad" : f >= warnAt ? "warn" : "info";
  return (
    <div className={cn("w-full max-w-sm", className)}>
      <div className="flex items-baseline justify-between text-sm text-foreground"><span>{formatBytes(used)} of {formatBytes(quota)} used</span><span className={cn("text-xs font-semibold", toneText[tone])}>{tone === "bad" ? "Almost full" : tone === "warn" ? "Running low" : `${Math.round(f * 100)}%`}</span></div>
      <Bar value={used} max={quota} tone={tone} label="Storage used" className="mt-1" />
      {tone !== "info" && onUpgrade && <button type="button" onClick={onUpgrade} className="mt-2 min-h-11 rounded-lg px-3 text-sm font-semibold text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Get more storage</button>}
    </div>
  );
}

export { StorageUsageBar };
