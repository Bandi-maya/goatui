"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RepertoireLevel = "learning" | "polishing" | "ready";

export interface RepertoireRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  piece: string;
  composer: string;
  level: RepertoireLevel;
  /** Played from memory. */
  memorised?: boolean;
  /** Last played text, for example 3 days ago. */
  lastPlayed: string;
}

const L: Record<RepertoireLevel, { word: string; n: number }> = { learning: { word: "Learning", n: 1 }, polishing: { word: "Polishing", n: 2 }, ready: { word: "Performance ready", n: 3 } };

/** A repertoire list row. The piece and composer, a level in words (Learning, Polishing, Performance ready) drawn as one to three filled steps, a From memory mark and when it was last played. Use inside a list. */
const RepertoireRow = React.forwardRef<HTMLDivElement, RepertoireRowProps>(({ piece, composer, level, memorised, lastPlayed, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border bg-card p-3", level === "ready" ? "border-2 border-foreground" : "border-border", className)} {...props}>
    <div className="min-w-0 flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{piece}</p>
      <p className="text-xs text-muted-foreground">{composer}, played {lastPlayed}</p>
      <div className="mt-1.5 flex items-center gap-2">
        <span aria-hidden className="flex gap-1">{[1, 2, 3].map((i) => <span key={i} className={cn("h-2 w-5 rounded-sm border", i <= L[level].n ? "border-foreground bg-foreground" : "border-dashed border-border")} />)}</span>
        <span className="text-xs font-semibold text-foreground">{L[level].word}</span>
      </div>
    </div>
    {memorised && <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border-2 border-foreground px-1.5 py-0.5 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>From memory</span>}
  </div>
));
RepertoireRow.displayName = "RepertoireRow";

export { RepertoireRow };
