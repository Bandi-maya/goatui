import * as React from "react";
import { cn } from "../lib/utils";
import { formatClock } from "./audio-utils";

export interface AudioMiniPlayerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  subtitle?: string;
  artworkSrc?: string;
  playing?: boolean;
  /** Seconds. */
  currentTime?: number;
  duration?: number;
  onPlayPause?: () => void;
  onSkipBack?: () => void;
  onSkipForward?: () => void;
  /** Seconds the skip buttons jump, used only in their labels. */
  skipBackSeconds?: number;
  skipForwardSeconds?: number;
  /** Pressing the title area opens the full player. */
  onExpand?: () => void;
}

/** Compact player bar with a thin progress line, play or pause and optional skip buttons. */
const AudioMiniPlayer = React.forwardRef<HTMLDivElement, AudioMiniPlayerProps>(({ title, subtitle, artworkSrc, playing = false, currentTime = 0, duration = 0, onPlayPause, onSkipBack, onSkipForward, skipBackSeconds = 15, skipForwardSeconds = 30, onExpand, className, ...props }, ref) => {
  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const btn = "flex size-10 cursor-pointer items-center justify-center rounded-full text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const info = (
    <>
      {artworkSrc ? <img src={artworkSrc} alt="" className="size-10 shrink-0 rounded-md object-cover" /> : <span aria-hidden className="size-10 shrink-0 rounded-md bg-muted" />}
      <span className="min-w-0 text-left">
        <span className="block truncate text-sm font-medium">{title}</span>
        {subtitle && <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>}
      </span>
    </>
  );
  return (
    <div ref={ref} role="region" aria-label="Player" className={cn("overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm", className)} {...props}>
      <div role="progressbar" aria-label={`Progress ${formatClock(currentTime)} of ${formatClock(duration)}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className="h-0.5 bg-muted"><div className="h-full bg-primary" style={{ width: `${pct}%` }} /></div>
      <div className="flex items-center gap-2 p-2">
        {onExpand ? <button type="button" onClick={onExpand} aria-label={`Open player: ${title}`} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{info}</button> : <div className="flex min-w-0 flex-1 items-center gap-3">{info}</div>}
        {onSkipBack && <button type="button" aria-label={`Back ${skipBackSeconds} seconds`} onClick={onSkipBack} className={btn}>↺</button>}
        <button type="button" aria-label={playing ? "Pause" : "Play"} aria-pressed={playing} onClick={onPlayPause} className={cn(btn, "bg-primary text-primary-foreground hover:bg-primary/90")}>{playing ? "❚❚" : "▶"}</button>
        {onSkipForward && <button type="button" aria-label={`Forward ${skipForwardSeconds} seconds`} onClick={onSkipForward} className={btn}>↻</button>}
      </div>
    </div>
  );
});
AudioMiniPlayer.displayName = "AudioMiniPlayer";

export { AudioMiniPlayer };
