"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScoreEntry {
  name: string;
  score: number;
}

export interface HighScoreBoardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Game name. */
  game: string;
  /** Entries, best first. */
  entries: ScoreEntry[];
  /** Name of the viewer's entry, to mark it. */
  you?: string;
}

/** A high score board row. Game name and an ordered list of entries with rank, name and score. The viewer's entry gets a You word and a bold primary frame. Order and scores are props. */
const HighScoreBoardRow = React.forwardRef<HTMLDivElement, HighScoreBoardRowProps>(({ game, entries, you, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <p className="text-sm font-semibold text-foreground">{game}, high scores</p>
    <ol className="mt-1.5 flex flex-col gap-1">
      {entries.map((e, i) => {
        const me = you !== undefined && e.name === you;
        return <li key={`${e.name}-${i}`} className={cn("flex items-center justify-between gap-3 rounded-md border-2 px-2 py-1 text-xs", me ? "border-primary font-semibold text-foreground" : "border-transparent text-foreground")}><span className="min-w-0 break-words"><span className="text-muted-foreground">{i + 1}.</span> {e.name}{me ? ", you" : ""}</span><span className="font-semibold">{e.score.toLocaleString("en-US")}</span></li>;
      })}
    </ol>
  </div>
));
HighScoreBoardRow.displayName = "HighScoreBoardRow";

export { HighScoreBoardRow };
