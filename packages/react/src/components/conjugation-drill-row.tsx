"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ConjugationDrillRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  verb?: string;
  tense?: string;
  prompt?: string;
  answer?: string;
}

/** Conjugation drill row: verb + tense prompt with reveal answer. */
export const ConjugationDrillRow = React.forwardRef<HTMLDivElement, ConjugationDrillRowProps>(function ConjugationDrillRow(
  { className, verb = "hablar", tense = "preterite", prompt = "yo", answer = "hable", ...props }, ref
) {
  const [revealed, setRevealed] = React.useState(false);
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{verb} <span className="font-normal text-muted-foreground">({tense})</span></p>
        <p className="break-words text-xs text-muted-foreground">{prompt} &rarr; {revealed ? <span className="font-medium text-foreground">{answer}</span> : "?"}</p>
      </div>
      <button
        type="button"
        aria-expanded={revealed}
        onClick={() => setRevealed(!revealed)}
        className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/20", FOCUS_RING)}
      >
        {revealed ? "Hide" : "Reveal"}
      </button>
    </div>
  );
});
