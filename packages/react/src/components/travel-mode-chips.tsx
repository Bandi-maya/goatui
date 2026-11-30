"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TravelMode = "drive" | "walk" | "cycle" | "transit";

export interface ModeTime { mode: TravelMode; /** Time text, for example 24 min. */ time: string }

export interface TravelModeChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  modes: readonly ModeTime[];
  value?: TravelMode;
  defaultValue?: TravelMode;
  onValueChange?: (mode: TravelMode) => void;
}

const LABEL: Record<TravelMode, string> = { drive: "Drive", walk: "Walk", cycle: "Cycle", transit: "Transit" };
const ICON: Record<TravelMode, string> = { drive: "M3 12l1.5-4.5h11L17 12v4H3zM5 14h.01M15 14h.01", walk: "M10 4.5a1.2 1.2 0 100-2.4 1.2 1.2 0 000 2.4zM8 17l1-5 2 2v3M9 12l-1-4 3-1 2 3h2", cycle: "M5 16a3 3 0 100-6 3 3 0 000 6zM15 16a3 3 0 100-6 3 3 0 000 6zM5 13l3-6h5l2 6M8 7l3 6", transit: "M5 3h10v11H5zM5 10h10M7 17l1-3M13 17l-1-3" };

/** Transport mode chips as a segmented radio group with the travel time in each. The chosen chip is filled, each has a stroke icon, the word and the time. Arrow keys move the choice. */
const TravelModeChips = React.forwardRef<HTMLDivElement, TravelModeChipsProps>(({ modes, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<TravelMode>(defaultValue ?? modes[0]?.mode), cur = value ?? inner;
  const pick = (m: TravelMode) => { setInner(m); onValueChange?.(m); };
  return (
    <div ref={ref} role="radiogroup" aria-label="Travel mode" className={cn("flex w-full max-w-md gap-1.5", className)} {...props}>
      {modes.map((m, i) => {
        const on = cur === m.mode;
        return (
          <button key={m.mode} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => pick(m.mode)} onKeyDown={(e) => { const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0; if (d) { e.preventDefault(); pick(modes[(i + d + modes.length) % modes.length].mode); } }} className={cn("flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center rounded-md border-2 border-foreground px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", on ? "bg-foreground text-background" : "text-foreground")}>
            <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[m.mode]} /></svg>
            <span className="text-xs font-semibold">{LABEL[m.mode]}</span><span className="text-xs tabular-nums">{m.time}</span>
          </button>
        );
      })}
    </div>
  );
});
TravelModeChips.displayName = "TravelModeChips";

export { TravelModeChips };
