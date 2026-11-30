"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpeakPracticeTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Phrase to say. */
  phrase: string;
  state: "idle" | "listening" | "done";
  /** Score 0 to 100 once done. */
  score?: number;
  onStart?: () => void;
  onStop?: () => void;
  onRetry?: () => void;
}

/** A speaking practice tile. The phrase, a mic button that says Tap to speak, Listening (with a Stop button and a moving bar) or a score with a word for it (Great, Close, Try again) and Retry. Motion stops with reduced motion. */
const SpeakPracticeTile = React.forwardRef<HTMLDivElement, SpeakPracticeTileProps>(({ phrase, state, score = 0, onStart, onStop, onRetry, className, ...props }, ref) => {
  const word = score >= 85 ? "Great" : score >= 60 ? "Close" : "Try again";
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-4 text-center", className)} {...props}>
      <p className="text-lg font-semibold text-foreground">{phrase}</p>
      <button type="button" onClick={state === "idle" ? onStart : state === "listening" ? onStop : onRetry} aria-label={state === "idle" ? "Start speaking" : state === "listening" ? "Stop" : "Retry"} className={cn("mx-auto mt-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", state === "listening" ? "bg-foreground text-background" : "text-foreground")}><svg aria-hidden viewBox="0 0 20 20" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{state === "listening" ? <rect x="5" y="5" width="10" height="10" fill="currentColor" /> : <path d="M10 2.5a2.5 2.5 0 00-2.5 2.5v5a2.5 2.5 0 005 0V5A2.5 2.5 0 0010 2.5zM4.5 9.5a5.5 5.5 0 0011 0M10 15v2.5" />}</svg></button>
      <p className="mt-2 text-sm font-semibold text-foreground" aria-live="polite">{state === "idle" ? "Tap to speak" : state === "listening" ? "Listening" : `${word}, ${Math.round(score)}%`}</p>
      {state === "listening" && <div aria-hidden className="mx-auto mt-2 flex h-5 items-end justify-center gap-1">{[0, 1, 2, 3, 4].map((i) => <span key={i} className="w-1.5 animate-pulse rounded-sm bg-foreground motion-reduce:animate-none" style={{ height: `${8 + ((i * 7) % 12)}px`, animationDelay: `${i * 120}ms` }} />)}</div>}
      {state === "done" && <p className="text-xs text-muted-foreground">Press the mic to try again.</p>}
    </div>
  );
});
SpeakPracticeTile.displayName = "SpeakPracticeTile";

export { SpeakPracticeTile };
