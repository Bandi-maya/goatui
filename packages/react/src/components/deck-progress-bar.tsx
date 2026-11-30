"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeckProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  deck?: string;
  mastered?: number;
  learning?: number;
  newCards?: number;
}

/** Deck progress bar: mastered / learning / new split with legend. */
export const DeckProgressBar = React.forwardRef<HTMLDivElement, DeckProgressBarProps>(function DeckProgressBar(
  { className, deck = "Spanish B1", mastered = 420, learning = 180, newCards = 90, ...props }, ref
) {
  const total = mastered + learning + newCards;
  const parts = [
    { label: "Mastered", n: mastered, tone: "bg-success" },
    { label: "Learning", n: learning, tone: "bg-warning" },
    { label: "New", n: newCards, tone: "bg-muted-foreground/30" },
  ];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{deck}</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{total} cards</span>
      </div>
      <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label={`${deck}: ${mastered} mastered, ${learning} learning, ${newCards} new`}>
        {parts.map((p) => (
          <div key={p.label} className={cn("h-full", p.tone)} style={{ width: `${total > 0 ? (p.n / total) * 100 : 0}%` }} />
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-1.5 text-xs">
            <span aria-hidden className={cn("size-2 shrink-0 rounded-full", p.tone)} />
            <span className="text-muted-foreground">{p.label}</span>
            <span className="tabular-nums font-medium text-foreground">{p.n}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
