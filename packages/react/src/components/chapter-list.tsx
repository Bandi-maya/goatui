"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Chapter { id: string; title: string; /** Start in seconds. */ start: number }
export interface ChapterListProps extends React.HTMLAttributes<HTMLOListElement> {
  chapters: readonly Chapter[];
  /** Playback position in seconds. The current chapter is found from it. */
  position: number;
  onChapterSelect?: (id: string, start: number) => void;
}

const stamp = (s: number) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = Math.floor(s % 60); return h ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}` : `${m}:${String(r).padStart(2, "0")}`; };

/** A chapter list. The current chapter is found from the position and marked with a bar on the left, a play mark and the words Now playing. Past chapters are ticked. */
const ChapterList = React.forwardRef<HTMLOListElement, ChapterListProps>(({ chapters, position, onChapterSelect, className, ...props }, ref) => {
  let cur = 0; chapters.forEach((c, i) => { if (position >= c.start) cur = i; });
  return (
    <ol ref={ref} className={cn("w-full max-w-md divide-y divide-border rounded-md border border-border bg-card", className)} {...props}>
      {chapters.map((c, i) => {
        const now = i === cur, past = i < cur;
        return (
          <li key={c.id}>
            <button type="button" aria-current={now ? "true" : undefined} onClick={() => onChapterSelect?.(c.id, c.start)} className={cn("relative flex min-h-12 w-full items-center gap-3 px-4 text-left", now && "bg-muted", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
              {now && <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-foreground" />}
              <span aria-hidden className="flex h-5 w-5 shrink-0 items-center justify-center text-foreground">{now ? <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M6 4l10 6-10 6z" /></svg> : past ? <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 10.5l4 4 8-9" /></svg> : <span className="text-xs tabular-nums text-muted-foreground">{i + 1}</span>}</span>
              <span className="min-w-0 flex-1"><span className={cn("block truncate text-sm text-foreground", now && "font-semibold")}>{c.title}</span>{now && <span className="block text-xs text-muted-foreground">Now playing</span>}</span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{stamp(c.start)}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
});
ChapterList.displayName = "ChapterList";

export { ChapterList };
