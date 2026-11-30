"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AmbientMixerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label: string;
  /** Volume 0 to 100. */
  volume?: number;
  defaultVolume?: number;
  muted?: boolean;
  defaultMuted?: boolean;
  onLevelChange?: (volume: number) => void;
  onMutedChange?: (muted: boolean) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** One channel of an ambient sound mixer: a name, a mute toggle with an icon and the word Muted, and a native volume slider with the number beside it. */
const AmbientMixerRow = React.forwardRef<HTMLDivElement, AmbientMixerRowProps>(({ label, volume, defaultVolume = 50, muted, defaultMuted = false, onLevelChange, onMutedChange, className, ...props }, ref) => {
  const [v, setV] = React.useState(defaultVolume), [m, setM] = React.useState(defaultMuted), vol = volume ?? v, mute = muted ?? m, id = React.useId();
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border border-border bg-card px-3 py-2", className)} {...props}>
      <button type="button" aria-pressed={mute} aria-label={`Mute ${label}`} onClick={() => { setM(!mute); onMutedChange?.(!mute); }} className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2", mute ? "border-foreground bg-foreground text-background" : "border-border text-foreground", focus)}>
        <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8v4h3l4 3V5L6 8z" />{mute ? <path d="M13 8l4 4M17 8l-4 4" /> : <path d="M13 7.5a3.5 3.5 0 010 5M15 5.5a6.5 6.5 0 010 9" />}</svg>
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between"><label htmlFor={id} className="text-sm font-semibold text-foreground">{label}</label><span className="text-xs tabular-nums text-muted-foreground">{mute ? "Muted" : `${vol}%`}</span></div>
        <input id={id} type="range" min={0} max={100} value={vol} disabled={mute} onChange={(e) => { const n = Number(e.target.value); setV(n); onLevelChange?.(n); }} className={cn("h-6 w-full accent-foreground disabled:opacity-40", focus)} />
      </div>
    </div>
  );
});
AmbientMixerRow.displayName = "AmbientMixerRow";

export { AmbientMixerRow };
