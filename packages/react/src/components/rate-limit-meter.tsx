"use client";

import * as React from "react";
import { Bar, toneText, type Tone } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface RateLimitMeterProps {
  /** Requests used in the current window. */
  used: number;
  limit: number;
  /** Seconds until the window resets. */
  resetInSeconds: number;
  /** Label for the limit, for example "API requests". */
  label?: string;
  className?: string;
}

const fmt = (s: number) => (s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m` : s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`);

/** Rate limit meter with remaining requests and a live countdown to reset. */
function RateLimitMeter({ used, limit, resetInSeconds, label = "Requests", className }: RateLimitMeterProps) {
  const [left, setLeft] = React.useState(resetInSeconds);
  React.useEffect(() => { setLeft(resetInSeconds); }, [resetInSeconds]);
  const running = left > 0;
  React.useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => window.clearInterval(t);
  }, [running, resetInSeconds]);
  const remaining = Math.max(0, limit - used);
  const f = limit > 0 ? used / limit : 0;
  const tone: Tone = remaining === 0 ? "bad" : f >= 0.8 ? "warn" : "info";
  return (
    <div className={cn("w-full max-w-sm", className)}>
      <div className="flex items-baseline justify-between text-sm text-foreground"><span>{label}</span><span className={cn("font-semibold tabular-nums", toneText[tone])}>{remaining} left</span></div>
      <Bar value={used} max={limit} tone={tone} label={`${label} used`} className="mt-1" />
      <p className="mt-1 text-xs text-muted-foreground">{used} of {limit} used. {remaining === 0 ? "Limit reached. " : ""}Resets in <time className="tabular-nums">{fmt(Math.max(0, left))}</time></p>
    </div>
  );
}

export { RateLimitMeter };
