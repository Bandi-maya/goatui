"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/media-utils";

export interface LyricLine {
  /** Start time in seconds. */
  at: number;
  text: string;
}

export interface KaraokeLyricsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  lines: readonly LyricLine[];
  /** Current playback time in seconds. */
  time: number;
  /** Called with a line's start time when it is clicked. */
  onSeek?: (time: number) => void;
}

/** Synced lyrics. The line at the current time is highlighted and kept in view. */
const KaraokeLyrics = React.forwardRef<HTMLDivElement, KaraokeLyricsProps>(({ lines, time, onSeek, className, ...props }, ref) => {
  let current = -1;
  lines.forEach((l, i) => { if (time >= l.at) current = i; });
  const activeRef = React.useRef<HTMLLIElement>(null);
  React.useEffect(() => {
    activeRef.current?.scrollIntoView?.({ block: "center", behavior: "smooth" });
  }, [current]);
  return (
    <div ref={ref} className={cn("max-h-64 w-full max-w-[380px] overflow-auto rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <ol aria-label="Lyrics" className="space-y-1">
        {lines.map((l, i) => (
          <li key={`${l.at}-${i}`} ref={i === current ? activeRef : undefined} aria-current={i === current ? "true" : undefined}>
            <button
              type="button"
              disabled={!onSeek}
              onClick={() => onSeek?.(l.at)}
              className={cn("min-h-11 w-full rounded-lg px-2 text-left text-xl font-semibold leading-snug transition-[color,opacity] duration-200 motion-reduce:transition-none", focusRing, i === current ? "text-foreground" : i < current ? "text-muted-foreground/60" : "text-muted-foreground")}
            >
              {l.text}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
});
KaraokeLyrics.displayName = "KaraokeLyrics";

export { KaraokeLyrics };
