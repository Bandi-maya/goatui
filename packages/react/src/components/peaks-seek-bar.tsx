"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { formatTime } from "../lib/format-time";

export interface PeaksSeekBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Peak heights from 0 to 1, one per bar. */
  peaks: readonly number[];
  position: number;
  duration: number;
  onSeek?: (seconds: number) => void;
  /** Bar area height in px. */
  height?: number;
}

/** Audio peaks as bars. Played bars are solid, the rest muted. Click or drag to seek, arrow keys step 5 seconds. */
const PeaksSeekBar = React.forwardRef<HTMLDivElement, PeaksSeekBarProps>(({ peaks, position, duration, onSeek, height = 56, className, ...props }, ref) => {
  const box = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef(false);
  const at = (x: number) => { const r = box.current!.getBoundingClientRect(); onSeek?.(Math.min(Math.max((x - r.left) / r.width, 0), 1) * duration); };
  const done = duration ? (position / duration) * peaks.length : 0;
  return (
    <div ref={ref} className={className} {...props}>
      <div ref={box} role="slider" tabIndex={0} aria-label="Seek" aria-valuemin={0} aria-valuemax={duration} aria-valuenow={Math.round(position)} aria-valuetext={`${formatTime(position)} of ${formatTime(duration)}`}
        onPointerDown={(e) => { drag.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); at(e.clientX); }} onPointerMove={(e) => drag.current && at(e.clientX)} onPointerUp={() => { drag.current = false; }}
        onKeyDown={(e) => { const d = e.key === "ArrowRight" ? 5 : e.key === "ArrowLeft" ? -5 : 0; if (d) { e.preventDefault(); onSeek?.(Math.min(Math.max(position + d, 0), duration)); } }}
        className="flex cursor-pointer touch-none items-center gap-px rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" style={{ height }}>
        {peaks.map((p, i) => <span key={i} aria-hidden className={cn("flex-1 rounded-full", i < done ? "bg-foreground" : "bg-muted-foreground/40")} style={{ height: `${Math.max(p, 0.08) * 100}%` }} />)}
      </div>
      <div className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>{formatTime(position)}</span><span>-{formatTime(duration - position)}</span></div>
    </div>
  );
});
PeaksSeekBar.displayName = "PeaksSeekBar";

export { PeaksSeekBar };
