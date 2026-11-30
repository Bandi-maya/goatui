"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type MoonPhase = "new" | "waxing-crescent" | "first-quarter" | "waxing-gibbous" | "full" | "waning-gibbous" | "last-quarter" | "waning-crescent";
export interface MoonPhaseTileProps extends Base {
  phase: MoonPhase;
  /** Illumination 0 to 100, from the app. */
  illumination?: number;
  /** Date text passed in. */
  date?: string;
}

const NAMES: Record<MoonPhase, string> = { new: "New moon", "waxing-crescent": "Waxing crescent", "first-quarter": "First quarter", "waxing-gibbous": "Waxing gibbous", full: "Full moon", "waning-gibbous": "Waning gibbous", "last-quarter": "Last quarter", "waning-crescent": "Waning crescent" };
const LIT: Record<MoonPhase, number> = { new: 0, "waxing-crescent": 0.25, "first-quarter": 0.5, "waxing-gibbous": 0.75, full: 1, "waning-gibbous": 0.75, "last-quarter": 0.5, "waning-crescent": 0.25 };

/** Moon phase tile with a drawn moon, the phase name and illumination. Phase and illumination come from the app. */
export const MoonPhaseTile = React.forwardRef<HTMLDivElement, MoonPhaseTileProps>(({ phase, illumination, date, className, label, ...props }, ref) => {
  const lit = LIT[phase]; const waxing = phase.startsWith("waxing") || phase === "first-quarter" || phase === "full" || phase === "new";
  const rx = Math.abs(1 - 2 * lit) * 18; const gibbous = lit > 0.5;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-[16rem] items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <svg viewBox="0 0 40 40" width="44" height="44" aria-hidden className="shrink-0"><circle cx="20" cy="20" r="18" className="fill-muted" />{lit > 0 && <g className="fill-foreground">{lit === 1 ? <circle cx="20" cy="20" r="18" /> : <path transform={waxing ? undefined : "translate(40 0) scale(-1 1)"} d={`M20 2 A18 18 0 0 1 20 38 A${rx} 18 0 0 ${gibbous ? 1 : 0} 20 2 Z`} />}</g>}</svg>
      <div className="min-w-0 flex-1"><p className="m-0 text-sm font-semibold text-foreground">{label ?? NAMES[phase]}</p><p className="m-0 text-xs tabular-nums text-muted-foreground">{illumination !== undefined ? `${Math.round(illumination)}% lit` : ""}{illumination !== undefined && date ? " \u00b7 " : ""}{date}</p></div>
    </div>
  );
});
MoonPhaseTile.displayName = "MoonPhaseTile";
