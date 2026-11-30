import * as React from "react";
import { cn } from "../lib/utils";
import { formatClock } from "./audio-utils";

export interface WalkthroughVideoCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  description?: string;
  thumbnailSrc?: string;
  /** Length in seconds. */
  duration?: number;
  watched?: boolean;
  onPlay?: () => void;
}

/** Card for a how-to video: thumbnail with play button, length, title and a Watched mark. Playing is the host's job. */
const WalkthroughVideoCard = React.forwardRef<HTMLElement, WalkthroughVideoCardProps>(({ title, description, thumbnailSrc, duration, watched = false, onPlay, className, ...props }, ref) => (
  <article ref={ref} className={cn("w-72 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)} {...props}>
    <button type="button" aria-label={`Watch ${title}${duration !== undefined ? `, ${formatClock(duration)}` : ""}`} onClick={onPlay} className="relative block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      {thumbnailSrc ? <img src={thumbnailSrc} alt="" loading="lazy" className="aspect-video w-full object-cover" /> : <span aria-hidden className="block aspect-video w-full bg-muted" />}
      <span aria-hidden className="absolute inset-0 flex items-center justify-center"><span className="flex size-12 items-center justify-center rounded-full bg-background/90 text-lg shadow">▶</span></span>
      {duration !== undefined && <span aria-hidden className="absolute bottom-2 right-2 rounded bg-background/85 px-1.5 py-0.5 text-[11px] tabular-nums">{formatClock(duration)}</span>}
    </button>
    <div className="p-3">
      <h3 className="text-sm font-semibold">{title}{watched && <span className="ml-2 text-xs font-normal text-muted-foreground">Watched</span>}</h3>
      {description && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{description}</p>}
    </div>
  </article>
));
WalkthroughVideoCard.displayName = "WalkthroughVideoCard";

export { WalkthroughVideoCard };
