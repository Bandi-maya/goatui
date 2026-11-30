"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { activeIndexAt, formatClock } from "./audio-utils";

export interface TranscriptCue {
  id: string;
  /** Start in seconds. */
  start: number;
  text: string;
  speaker?: string;
}

export interface TranscriptViewerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Sorted by start. */
  cues: readonly TranscriptCue[];
  currentTime?: number;
  onSeek?: (seconds: number) => void;
  /** Highlights matches of this text. Case-insensitive, plain text. */
  query?: string;
  /** Scroll the current cue into view as time moves. */
  follow?: boolean;
  emptyText?: string;
}

function Highlight({ text, query }: { text: string; query?: string }) {
  const q = query?.trim();
  if (!q) return <>{text}</>;
  const lower = text.toLowerCase(), ql = q.toLowerCase();
  const parts: React.ReactNode[] = [];
  let i = 0, k = 0;
  for (;;) {
    const j = lower.indexOf(ql, i);
    if (j === -1) break;
    if (j > i) parts.push(text.slice(i, j));
    parts.push(<mark key={k++} className="rounded bg-primary/25 text-foreground">{text.slice(j, j + q.length)}</mark>);
    i = j + q.length;
  }
  parts.push(text.slice(i));
  return <>{parts}</>;
}

/** Transcript with the current line marked, click-to-seek, search highlighting and optional follow scrolling. */
const TranscriptViewer = React.forwardRef<HTMLDivElement, TranscriptViewerProps>(({ cues, currentTime = 0, onSeek, query, follow = false, emptyText = "No transcript available.", className, ...props }, ref) => {
  const active = activeIndexAt(cues.map((c) => c.start), currentTime);
  const activeRef = React.useRef<HTMLLIElement | null>(null);
  React.useEffect(() => {
    if (follow && typeof activeRef.current?.scrollIntoView === "function") activeRef.current.scrollIntoView({ block: "nearest" });
  }, [follow, active]);
  if (cues.length === 0) return <p className="py-6 text-center text-xs text-muted-foreground">{emptyText}</p>;
  return (
    <div ref={ref} className={cn("max-h-96 overflow-y-auto", className)} {...props}>
      <ol aria-label="Transcript" className="space-y-1">
        {cues.map((c, i) => (
          <li key={c.id} ref={i === active ? activeRef : undefined} aria-current={i === active ? "true" : undefined}>
            <button type="button" onClick={() => onSeek?.(c.start)} className={cn("flex w-full cursor-pointer gap-3 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i === active ? "bg-primary/10 text-foreground" : "text-muted-foreground")}>
              <span className="w-10 shrink-0 pt-0.5 text-xs tabular-nums">{formatClock(c.start)}</span>
              <span className="min-w-0">
                {c.speaker && <span className="mr-1 font-semibold text-foreground">{c.speaker}:</span>}
                <Highlight text={c.text} query={query} />
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
});
TranscriptViewer.displayName = "TranscriptViewer";

export { TranscriptViewer };
