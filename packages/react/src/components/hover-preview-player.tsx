"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Icon, focusRing, formatTime } from "../lib/media-utils";

export interface HoverPreviewPlayerProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "title" | "children"> {
  title: string;
  /** Length in seconds. */
  duration: number;
  /** Poster content, for example an <img>. */
  poster?: React.ReactNode;
  /** Shown while hovering or focused, for example a short looping clip. */
  preview?: React.ReactNode;
  onPlay?: () => void;
}

/** A video thumbnail that previews on hover or focus and plays on click. */
const HoverPreviewPlayer = React.forwardRef<HTMLButtonElement, HoverPreviewPlayerProps>(({ title, duration, poster, preview, onPlay, className, ...props }, ref) => {
  const [hot, setHot] = React.useState(false);
  return (
    <button
      ref={ref}
      type="button"
      aria-label={`Play ${title}, ${formatTime(duration)}`}
      onClick={onPlay}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      className={cn("group relative block aspect-video w-full max-w-[320px] overflow-hidden rounded-xl border border-border bg-secondary text-left", focusRing, className)}
      {...props}
    >
      <span className="absolute inset-0 block">{hot && preview ? preview : poster}</span>
      <span aria-hidden="true" className={cn("absolute inset-0 grid place-items-center bg-background/30 transition-opacity", hot ? "opacity-100" : "opacity-0")}>
        <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg"><Icon name="play" /></span>
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2 pt-6 bg-background/90">
        <strong className="truncate text-xs text-foreground">{title}</strong>
        <span className="shrink-0 rounded bg-background/80 px-1 text-[10px] tabular-nums text-foreground">{formatTime(duration)}</span>
      </span>
    </button>
  );
});
HoverPreviewPlayer.displayName = "HoverPreviewPlayer";

export { HoverPreviewPlayer };
