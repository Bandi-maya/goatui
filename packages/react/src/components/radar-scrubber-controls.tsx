"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, focusRing, useControllable } from "../lib/wx-utils";

export interface RadarScrubberControlsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  /** Frame labels, oldest first, such as times. */
  frames: readonly string[];
  frame?: number;
  defaultFrame?: number;
  onFrameChange?: (index: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
}

const btn = cn("grid min-h-11 min-w-11 place-items-center rounded-full bg-secondary px-3 text-sm font-semibold text-secondary-foreground disabled:opacity-50", focusRing);

/** Controls for a radar loop: previous, play or pause, next and a frame slider. It has no timer. The parent advances frames while playing. */
const RadarScrubberControls = React.forwardRef<HTMLDivElement, RadarScrubberControlsProps>(({ frames, frame, defaultFrame = 0, onFrameChange, playing, defaultPlaying = false, onPlayingChange, className, ...props }, ref) => {
  const last = Math.max(frames.length - 1, 0);
  const [i, setI] = useControllable(frame, defaultFrame, onFrameChange);
  const [on, setOn] = useControllable(playing, defaultPlaying, onPlayingChange);
  const cur = clamp(i, 0, last);
  return (
    <div ref={ref} role="group" aria-label="Radar controls" className={cn("w-full max-w-[420px] rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="flex items-center gap-2">
        <button type="button" className={btn} disabled={cur <= 0} onClick={() => setI(cur - 1)} aria-label="Previous frame">‹</button>
        <button type="button" className={cn(btn, "bg-primary text-primary-foreground")} onClick={() => setOn(!on)} aria-pressed={on}>{on ? "Pause" : "Play"}</button>
        <button type="button" className={btn} disabled={cur >= last} onClick={() => setI(cur + 1)} aria-label="Next frame">›</button>
        <span className="ml-auto text-sm tabular-nums text-muted-foreground" aria-live="off">Frame {cur + 1} of {frames.length}{frames[cur] ? ` · ${frames[cur]}` : ""}</span>
      </div>
      <input type="range" aria-label="Radar frame" min={0} max={last} step={1} value={cur} aria-valuetext={frames[cur] ?? `Frame ${cur + 1}`} onChange={(e) => setI(Number(e.target.value))} className={cn("mt-2 h-11 w-full accent-primary", focusRing)} />
    </div>
  );
});
RadarScrubberControls.displayName = "RadarScrubberControls";

export { RadarScrubberControls };
