"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EpisodeChapterMarkerRowProps extends Base {
  /** Start time text, for example "12:30". */
  time: string;
  title: string;
  /** True for the chapter now playing. */
  playing?: boolean;
  onJump?: () => void;
}

/** Episode chapter marker. Says Playing for the current chapter. */
export const EpisodeChapterMarkerRow = React.forwardRef<HTMLDivElement, EpisodeChapterMarkerRowProps>(({ time, title, playing, onJump, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="w-12 shrink-0 text-sm font-semibold tabular-nums text-muted-foreground">{time}</span>
      <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? title}</p>
      {playing && <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-primary/10">Playing</span>}
      {onJump && !playing && <button type="button" onClick={onJump} aria-label={`Jump to ${title}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Jump</button>}
    </div>
  );
});
EpisodeChapterMarkerRow.displayName = "EpisodeChapterMarkerRow";
