"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlaybackSpeedPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  speeds?: readonly number[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (speed: number) => void;
}

const word = (s: number) => `${s}x`;

/** A row of playback speeds as a radio group with the current speed written large above. A press sets it, left and right arrows step, and a Reset button returns to 1x. */
const PlaybackSpeedPicker = React.forwardRef<HTMLDivElement, PlaybackSpeedPickerProps>(({ speeds = [0.75, 1, 1.25, 1.5, 1.75, 2], value, defaultValue = 1, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), cur = value ?? inner;
  const set = (s: number) => { setInner(s); onValueChange?.(s); };
  const key = (e: React.KeyboardEvent) => { const k = speeds.indexOf(cur), d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const n = speeds[Math.min(Math.max(k + d, 0), speeds.length - 1)]; set(n); (e.currentTarget.querySelector(`[data-s="${n}"]`) as HTMLElement | null)?.focus(); };
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-xs font-medium text-muted-foreground">Playback speed</p><button type="button" disabled={cur === 1} onClick={() => set(1)} className={cn("min-h-9 rounded-md px-2 text-xs font-medium text-foreground underline underline-offset-4 disabled:no-underline disabled:opacity-40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Reset</button></div>
      <p role="status" className="my-1 text-3xl font-semibold tabular-nums text-foreground">{word(cur)}</p>
      <div role="radiogroup" aria-label="Playback speed" onKeyDown={key} className="grid grid-cols-6 gap-1">
        {speeds.map((s) => <button key={s} data-s={s} type="button" role="radio" aria-checked={s === cur} tabIndex={s === cur ? 0 : -1} onClick={() => set(s)} className={cn("min-h-11 rounded-md border-2 text-sm tabular-nums active:scale-[0.94]", s === cur ? "border-foreground bg-foreground text-background" : "border-border text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{s}</button>)}
      </div>
    </div>
  );
});
PlaybackSpeedPicker.displayName = "PlaybackSpeedPicker";

export { PlaybackSpeedPicker };
