import * as React from "react";
import { cn } from "../lib/utils";
import { activeIndexAt, formatClock } from "./audio-utils";
import { chapterSpans } from "./video-utils";

export interface VideoChapter {
  id: string;
  title: string;
  /** Start in seconds. */
  start: number;
}

export interface VideoChapterBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Sorted by start. */
  chapters: readonly VideoChapter[];
  duration: number;
  currentTime?: number;
  onSeek?: (seconds: number) => void;
}

/** Progress bar split into chapter segments. Each segment seeks to its chapter. The current chapter title shows below. */
const VideoChapterBar = React.forwardRef<HTMLDivElement, VideoChapterBarProps>(({ chapters, duration, currentTime = 0, onSeek, className, ...props }, ref) => {
  const spans = chapterSpans(chapters.map((c) => c.start), duration);
  const active = activeIndexAt(chapters.map((c) => c.start), currentTime);
  const t = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  return (
    <div ref={ref} className={cn("space-y-1", className)} {...props}>
      <ol aria-label="Chapters" className="flex h-3 gap-0.5">
        {chapters.map((c, i) => {
          const { from, to } = spans[i];
          const fill = to > from ? Math.min(1, Math.max(0, (t - from) / (to - from))) : 0;
          return (
            <li key={c.id} aria-current={i === active ? "true" : undefined} style={{ flexGrow: Math.max(0.0001, to - from), flexBasis: 0 }} className="min-w-1">
              <button type="button" aria-label={`${c.title}, ${formatClock(c.start)}`} onClick={() => onSeek?.(c.start)} className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-sm bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="absolute inset-y-0 left-0 bg-primary" style={{ width: `${fill * 100}%` }} />
              </button>
            </li>
          );
        })}
      </ol>
      <p className="truncate text-xs text-muted-foreground" aria-live="off">{active >= 0 ? chapters[active].title : ""}</p>
    </div>
  );
});
VideoChapterBar.displayName = "VideoChapterBar";

export { VideoChapterBar };
