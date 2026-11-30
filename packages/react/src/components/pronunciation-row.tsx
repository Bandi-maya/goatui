"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface PronunciationRowProps extends React.HTMLAttributes<HTMLDivElement> {
  word?: string;
  phonetic?: string;
  /** Language or accent label. */
  accent?: string;
  onPlay?: () => void;
  onPlaySlow?: () => void;
}

/** Pronunciation play button row: word, IPA and normal/slow playback. */
export const PronunciationRow = React.forwardRef<HTMLDivElement, PronunciationRowProps>(function PronunciationRow(
  { className, word = "el gato", phonetic = "/el ˈɡa.to/", accent = "Spanish (Spain)", onPlay, onPlaySlow, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <button
        type="button"
        aria-label={`Play ${word}`}
        onClick={onPlay}
        className={cn("flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20", FOCUS_RING)}
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
      </button>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{word}</p>
        <p className="break-words text-xs text-muted-foreground">{phonetic} &middot; {accent}</p>
      </div>
      <button
        type="button"
        aria-label={`Play ${word} slowly`}
        onClick={onPlaySlow}
        className={cn("flex shrink-0 items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted", FOCUS_RING)}
      >
        <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden="true"><path d="M6 5v14l8-7zM16 5v14l4-3.5z" opacity="0.6" /></svg>
        Slow
      </button>
    </div>
  );
});
