import * as React from "react";
import { cn } from "../lib/utils";
import { formatClock } from "./audio-utils";
import { watchedFraction } from "./video-utils";

export interface VideoEpisodeCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  /** Label such as "S1 E3". */
  number?: string;
  description?: string;
  thumbnailSrc?: string;
  /** Length in seconds. */
  duration?: number;
  /** Watched seconds. */
  position?: number;
  /** Marks the episode being played. */
  current?: boolean;
  onPlay?: () => void;
}

/** Episode card with thumbnail, number, length, summary and a watched bar. Finished episodes read "Watched". */
const VideoEpisodeCard = React.forwardRef<HTMLElement, VideoEpisodeCardProps>(({ title, number, description, thumbnailSrc, duration, position = 0, current = false, onPlay, className, ...props }, ref) => {
  const frac = watchedFraction(position, duration ?? 0);
  const watched = frac >= 0.95;
  return (
    <article ref={ref} aria-current={current ? "true" : undefined} className={cn("overflow-hidden rounded-xl border bg-card text-card-foreground", current ? "border-primary" : "border-border", className)} {...props}>
      <button type="button" aria-label={`${position > 0 && !watched ? "Resume" : "Play"} ${title}`} onClick={onPlay} className="group relative block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {thumbnailSrc ? <img src={thumbnailSrc} alt="" loading="lazy" className="aspect-video w-full object-cover" /> : <span aria-hidden className="block aspect-video w-full bg-muted" />}
        {duration !== undefined && <span className="absolute bottom-2 right-2 rounded bg-background/85 px-1.5 py-0.5 text-[11px] tabular-nums">{formatClock(duration)}</span>}
        {frac > 0 && !watched && <span role="progressbar" aria-label="Watched" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(frac * 100)} className="absolute inset-x-0 bottom-0 block h-1 bg-muted"><span className="block h-full bg-primary" style={{ width: `${frac * 100}%` }} /></span>}
      </button>
      <div className="p-3">
        <p className="text-xs text-muted-foreground">{[number, current && "Now playing", watched && "Watched"].filter(Boolean).join(" · ")}</p>
        <h3 className="text-sm font-semibold">{title}</h3>
        {description && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{description}</p>}
      </div>
    </article>
  );
});
VideoEpisodeCard.displayName = "VideoEpisodeCard";

export { VideoEpisodeCard };
