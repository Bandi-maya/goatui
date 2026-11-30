import * as React from "react";
import { cn } from "../lib/utils";
import { activeIndexAt, formatClock } from "./audio-utils";

export interface EpisodeChapter {
  id: string;
  title: string;
  /** Start in seconds. */
  start: number;
}

export interface EpisodeChapterListProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "children"> {
  /** Sorted by start. */
  chapters: readonly EpisodeChapter[];
  currentTime?: number;
  onSeek?: (seconds: number) => void;
  emptyText?: string;
}

/** Chapter list with the current chapter marked. Each row seeks to its start. */
const EpisodeChapterList = React.forwardRef<HTMLOListElement, EpisodeChapterListProps>(({ chapters, currentTime = 0, onSeek, emptyText = "No chapters.", className, ...props }, ref) => {
  if (chapters.length === 0) return <p className="py-4 text-center text-xs text-muted-foreground">{emptyText}</p>;
  const active = activeIndexAt(chapters.map((c) => c.start), currentTime);
  return (
    <ol ref={ref} aria-label="Chapters" className={cn("divide-y divide-border", className)} {...props}>
      {chapters.map((c, i) => (
        <li key={c.id} aria-current={i === active ? "true" : undefined}>
          <button type="button" onClick={() => onSeek?.(c.start)} className={cn("flex min-h-11 w-full cursor-pointer items-center gap-3 px-2 text-left text-sm hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i === active && "bg-primary/10 font-medium")}>
            <span className="w-12 shrink-0 text-xs tabular-nums text-muted-foreground">{formatClock(c.start)}</span>
            <span className="min-w-0 flex-1 truncate">{c.title}</span>
            {i === active && <span className="text-xs text-primary">Now</span>}
          </button>
        </li>
      ))}
    </ol>
  );
});
EpisodeChapterList.displayName = "EpisodeChapterList";

export { EpisodeChapterList };
