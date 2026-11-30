import * as React from "react";
import { cn } from "../lib/utils";
import { formatClock, formatTimeLeft } from "./audio-utils";

export interface PodcastEpisodeRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  show?: string;
  artworkSrc?: string;
  /** Release date text, e.g. "Nov 28". */
  published?: string;
  description?: string;
  /** Length in seconds. */
  duration: number;
  /** Listened position in seconds. */
  position?: number;
  playing?: boolean;
  onPlayPause?: () => void;
  onAddToQueue?: () => void;
}

/** Episode list row: artwork, title, date, summary, play button and listening progress. */
const PodcastEpisodeRow = React.forwardRef<HTMLElement, PodcastEpisodeRowProps>(({ title, show, artworkSrc, published, description, duration, position = 0, playing = false, onPlayPause, onAddToQueue, className, ...props }, ref) => {
  const played = duration > 0 && position >= duration;
  const pct = duration > 0 ? Math.min(100, (position / duration) * 100) : 0;
  return (
    <article ref={ref} className={cn("flex gap-3 rounded-xl p-3 text-card-foreground", played && "opacity-70", className)} {...props}>
      {artworkSrc ? <img src={artworkSrc} alt="" loading="lazy" className="size-16 shrink-0 rounded-lg object-cover" /> : <div aria-hidden className="size-16 shrink-0 rounded-lg bg-muted" />}
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{[show, published].filter(Boolean).join(" · ")}</p>
        <h3 className="truncate text-sm font-semibold">{title}</h3>
        {description && <p className="line-clamp-2 text-xs text-muted-foreground">{description}</p>}
        <div className="mt-2 flex items-center gap-2">
          <button type="button" aria-label={`${playing ? "Pause" : "Play"} ${title}`} aria-pressed={playing} onClick={onPlayPause} className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{playing ? "❚❚" : "▶"}</button>
          <div className="min-w-0 flex-1">
            {position > 0 && <div role="progressbar" aria-label="Listening progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className="mb-1 h-1 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${pct}%` }} /></div>}
            <span className="text-xs tabular-nums text-muted-foreground">{position > 0 ? formatTimeLeft(duration, position) : formatClock(duration)}</span>
          </div>
          {onAddToQueue && <button type="button" aria-label={`Add ${title} to queue`} onClick={onAddToQueue} className="min-h-9 cursor-pointer rounded-lg px-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">+ Queue</button>}
        </div>
      </div>
    </article>
  );
});
PodcastEpisodeRow.displayName = "PodcastEpisodeRow";

export { PodcastEpisodeRow };
