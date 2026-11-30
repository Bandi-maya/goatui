"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TimeOffRingProps {
  /** Days or hours, as long as all three use the same unit. */
  total: number;
  used: number;
  pending?: number;
  unit?: string;
  label?: string;
  size?: number;
  className?: string;
}

/** Leave balance ring. Used and pending arcs sit on the track, remaining is written in the middle. */
function TimeOffRing({ total, used, pending = 0, unit = "days", label = "Annual leave", size = 128, className }: TimeOffRingProps) {
  const r = 52, c = 2 * Math.PI * r;
  const f = (n: number) => Math.max(0, Math.min(1, total > 0 ? n / total : 0));
  const left = Math.max(0, total - used - pending);
  const over = used + pending > total;
  return (
    <figure className={cn("inline-flex flex-col items-center gap-2 text-foreground", className)}>
      <div role="img" aria-label={`${label}: ${left} of ${total} ${unit} left, ${used} used, ${pending} pending`} style={{ width: size, height: size }} className="relative">
        <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
          <circle cx="64" cy="64" r={r} fill="none" strokeWidth="12" className="stroke-muted" />
          <circle cx="64" cy="64" r={r} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-primary transition-[stroke-dasharray] duration-500 ease-out motion-reduce:transition-none" strokeDasharray={`${f(used) * c} ${c}`} />
          {pending > 0 && <circle cx="64" cy="64" r={r} fill="none" strokeWidth="12" className="stroke-warning transition-[stroke-dasharray] duration-500 ease-out motion-reduce:transition-none" strokeDasharray={`${f(pending) * c} ${c}`} strokeDashoffset={-f(used) * c} />}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-2xl font-semibold tabular-nums">{left}</span><span className="text-xs text-muted-foreground">{unit} left</span></div>
      </div>
      <figcaption className="text-center text-sm"><span className="font-medium">{label}</span><span className="block text-xs text-muted-foreground">{used} used{pending > 0 ? `, ${pending} pending` : ""} of {total}{over ? ". Over balance" : ""}</span></figcaption>
    </figure>
  );
}

export { TimeOffRing };
