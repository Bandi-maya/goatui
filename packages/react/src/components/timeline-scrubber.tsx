"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SeekBar, formatTime } from "../lib/media-utils";

export interface TimelineMarker {
  at: number;
  label: string;
}

export interface TimelineScrubberProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  duration: number;
  time: number;
  onTimeChange: (time: number) => void;
  markers?: readonly TimelineMarker[];
}

/** A seek bar with chapter markers. Each marker is a button that jumps to its time. */
const TimelineScrubber = React.forwardRef<HTMLDivElement, TimelineScrubberProps>(({ duration, time, onTimeChange, markers = [], className, ...props }, ref) => {
  let chapter = "";
  markers.forEach((m) => { if (time >= m.at) chapter = m.label; });
  return (
    <div ref={ref} className={cn("w-full max-w-[420px]", className)} {...props}>
      <div className="flex justify-between text-xs">
        <span className="font-medium">{chapter}</span>
        <span className="tabular-nums text-muted-foreground">{formatTime(time)} / {formatTime(duration)}</span>
      </div>
      <SeekBar label="Seek" value={time} max={duration} onChange={onTimeChange} />
      {markers.length ? (
        <ul className="relative h-11" aria-label="Chapters">
          {markers.map((m) => (
            <li key={m.label} className="absolute top-0 -translate-x-1/2" style={{ left: `${duration ? (m.at / duration) * 100 : 0}%` }}>
              <button type="button" aria-label={`${m.label}, ${formatTime(m.at)}`} onClick={() => onTimeChange(m.at)} className="grid size-11 place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <i className={cn("size-2 rounded-full", time >= m.at ? "bg-primary" : "bg-border")} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
});
TimelineScrubber.displayName = "TimelineScrubber";

export { TimelineScrubber };
