"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WordPronounceCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The word in the language being learned. */
  word: string;
  /** Meaning in the learner's language. */
  meaning: string;
  /** Pronunciation guide, for example /bon-ZHOOR/. */
  phonetic: string;
  /** Part of speech, for example noun. */
  kind?: string;
  /** Example sentence. */
  example?: string;
  onPlay?: () => void;
  onPlaySlow?: () => void;
}

const F = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A vocabulary card. The word large, a pronunciation row with the guide and two buttons, Play and Slow, then the meaning and an example. The buttons carry words, not only an icon. */
const WordPronounceCard = React.forwardRef<HTMLDivElement, WordPronounceCardProps>(({ word, meaning, phonetic, kind, example, onPlay, onPlaySlow, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-4", className)} {...props}>
    <div className="flex items-baseline gap-2"><p lang="und" className="text-3xl font-semibold text-foreground">{word}</p>{kind && <span className="text-xs text-muted-foreground">{kind}</span>}</div>
    <div className="mt-2 flex items-center gap-2 border-y border-border py-2">
      <p className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">{phonetic}</p>
      <button type="button" onClick={onPlay} aria-label={`Play ${word}`} className={cn("flex min-h-10 items-center gap-1 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", F)}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M5 4l11 6-11 6z" /></svg>Play</button>
      <button type="button" onClick={onPlaySlow} aria-label={`Play ${word} slowly`} className={cn("min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", F)}>Slow</button>
    </div>
    <p className="mt-2 text-base text-foreground">{meaning}</p>
    {example && <p className="mt-1 text-sm italic text-muted-foreground">{example}</p>}
  </div>
));
WordPronounceCard.displayName = "WordPronounceCard";

export { WordPronounceCard };
