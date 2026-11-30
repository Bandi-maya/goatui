"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AudioVolumeSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 0 to 1. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
}

/** Mute button and volume slider. Dragging up from zero unmutes. The slider reads 0 while muted but keeps the old level. */
const AudioVolumeSlider = React.forwardRef<HTMLDivElement, AudioVolumeSliderProps>(({ value, defaultValue = 0.8, onValueChange, muted, defaultMuted = false, onMutedChange, className, ...props }, ref) => {
  const [iv, setIv] = React.useState(defaultValue);
  const [im, setIm] = React.useState(defaultMuted);
  const v = value ?? iv;
  const m = muted ?? im;
  const setMuted = (n: boolean) => { if (muted === undefined) setIm(n); onMutedChange?.(n); };
  const shown = m ? 0 : v;
  const icon = shown === 0 ? "🔇" : shown < 0.5 ? "🔉" : "🔊";
  return (
    <div ref={ref} className={cn("inline-flex items-center gap-2", className)} {...props}>
      <button type="button" aria-label={m ? "Unmute" : "Mute"} aria-pressed={m} onClick={() => setMuted(!m)} className="flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden>{icon}</span></button>
      <input type="range" aria-label="Volume" min={0} max={100} step={1} value={Math.round(shown * 100)} aria-valuetext={`${Math.round(shown * 100)} percent`}
        onChange={(e) => { const n = Number(e.target.value) / 100; if (value === undefined) setIv(n); onValueChange?.(n); if (m && n > 0) setMuted(false); }}
        className="h-5 w-28 cursor-pointer accent-primary" />
    </div>
  );
});
AudioVolumeSlider.displayName = "AudioVolumeSlider";

export { AudioVolumeSlider };
