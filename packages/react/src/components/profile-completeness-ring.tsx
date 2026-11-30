"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ProfileCompletenessRingProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** 0 to 100. */
  percent: number;
  /** What is still missing, for example "Add a summary". */
  missing?: string[];
  size?: number;
}

/** Completeness ring with the percent in the center and the missing items listed. */
export const ProfileCompletenessRing = React.forwardRef<HTMLDivElement, ProfileCompletenessRingProps>(({ percent, missing, size = 72, className, label, ...props }, ref) => {
  const p = Math.min(100, Math.max(0, Math.round(percent)));
  const r = 30; const c = 2 * Math.PI * r;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-sm items-center gap-4 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div role="img" aria-label={`${label ?? "Profile"} ${p} percent complete`} className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 72 72" width={size} height={size} className="-rotate-90" aria-hidden><circle cx="36" cy="36" r={r} fill="none" strokeWidth="7" className="stroke-muted" /><circle cx="36" cy="36" r={r} fill="none" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p / 100)} className={cn("transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none", p === 100 ? "stroke-success" : "stroke-primary")} /></svg>
        <span className="absolute inset-0 grid place-items-center text-base font-bold tabular-nums text-foreground">{p}%</span>
      </div>
      <div className="min-w-0 flex-1"><p className="m-0 text-sm font-semibold text-foreground">{p === 100 ? "Profile complete" : `${label ?? "Profile"} ${p}% complete`}</p>{missing && missing.length > 0 && <ul className="m-0 mt-1 grid list-none gap-0.5 p-0 text-xs text-muted-foreground">{missing.map((m) => <li key={m}>{"\u2022"} {m}</li>)}</ul>}</div>
    </div>
  );
});
ProfileCompletenessRing.displayName = "ProfileCompletenessRing";
