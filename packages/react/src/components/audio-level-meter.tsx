import * as React from "react";
import { cn } from "../lib/utils";
import { formatClock, levelToDb } from "./audio-utils";

export interface AudioLevelMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current level, 0 to 1 (linear). */
  level: number;
  /** Recent peak, 0 to 1, drawn as a hold marker. */
  peak?: number;
  segments?: number;
  recording?: boolean;
  /** Elapsed seconds, shown while recording. */
  elapsedSeconds?: number;
}

/** Input level meter for recording. role=meter with a dB reading, a peak hold marker and a text Clipping warning at 95% or more. */
const AudioLevelMeter = React.forwardRef<HTMLDivElement, AudioLevelMeterProps>(({ level, peak, segments = 16, recording = false, elapsedSeconds, className, ...props }, ref) => {
  const l = Math.min(1, Math.max(0, Number.isFinite(level) ? level : 0));
  const db = levelToDb(l);
  const lit = Math.round(l * segments);
  const peakAt = peak === undefined ? -1 : Math.min(segments - 1, Math.max(0, Math.round(peak * segments) - 1));
  const clipping = (peak ?? l) >= 0.95;
  return (
    <div ref={ref} className={cn("inline-flex flex-col gap-1", className)} {...props}>
      <div className="flex items-center gap-2 text-xs">
        {recording && <span className="inline-flex items-center gap-1.5 font-medium text-destructive"><span aria-hidden className="size-2 animate-pulse rounded-full bg-destructive motion-reduce:animate-none" />REC{elapsedSeconds !== undefined && <span className="tabular-nums">{formatClock(elapsedSeconds)}</span>}</span>}
        <span className="tabular-nums text-muted-foreground">{Number.isFinite(db) ? `${Math.round(db)} dB` : "-∞ dB"}</span>
        {clipping && <span role="alert" className="font-semibold text-destructive">Clipping</span>}
      </div>
      <div role="meter" aria-label="Input level" aria-valuemin={0} aria-valuemax={1} aria-valuenow={Math.round(l * 100) / 100} aria-valuetext={Number.isFinite(db) ? `${Math.round(db)} decibels` : "silent"} className="flex gap-0.5">
        {Array.from({ length: segments }, (_, i) => {
          const hot = i >= segments - 2;
          const on = i < lit || i === peakAt;
          return <span key={i} data-on={on || undefined} className={cn("h-4 w-1.5 rounded-sm", on ? (hot ? "bg-destructive" : "bg-primary") : "bg-muted")} />;
        })}
      </div>
    </div>
  );
});
AudioLevelMeter.displayName = "AudioLevelMeter";

export { AudioLevelMeter };
