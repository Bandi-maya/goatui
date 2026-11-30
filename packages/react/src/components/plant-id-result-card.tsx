"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlantMatch { id: string; name: string; latin: string; /** 0 to 100. */ confidence: number }

export interface PlantIdResultCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Matches in any order, the best is shown first. */
  matches: readonly PlantMatch[];
  onSave?: (id: string) => void;
  onReject?: () => void;
}

const word = (n: number) => (n >= 80 ? "Strong match" : n >= 50 ? "Probable" : "Weak match");

/** The result of identifying a plant. The best match is large with its Latin name and a confidence word and percent, other matches are listed under it and can be picked, and Save to garden and Not this plant buttons follow. */
const PlantIdResultCard = React.forwardRef<HTMLDivElement, PlantIdResultCardProps>(({ matches, onSave, onReject, className, ...props }, ref) => {
  const sorted = [...matches].sort((a, b) => b.confidence - a.confidence), [pick, setPick] = React.useState(sorted[0]?.id), cur = sorted.find((m) => m.id === pick) ?? sorted[0], rest = sorted.filter((m) => m !== cur);
  if (!cur) return <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3 text-sm text-muted-foreground", className)} {...props}>No match found. Try a clearer photo of the leaves.</div>;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{word(cur.confidence)}, {cur.confidence}%</p>
      <p className="mt-0.5 text-xl font-semibold text-foreground">{cur.name}</p>
      <p className="text-sm italic text-muted-foreground">{cur.latin}</p>
      <div role="img" aria-label={`Confidence ${cur.confidence} percent`} className="mt-2 h-2 overflow-hidden rounded-md border-2 border-foreground"><div className="h-full bg-foreground" style={{ width: `${cur.confidence}%` }} /></div>
      {rest.length > 0 && (
        <div className="mt-3"><p className="text-xs font-semibold text-foreground">Other matches</p>
          <ul className="mt-1">{rest.map((m) => <li key={m.id}><button type="button" onClick={() => setPick(m.id)} className="flex min-h-10 w-full items-center justify-between gap-2 rounded-md px-1 text-left text-sm text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="min-w-0 break-words">{m.name} <span className="text-xs italic text-muted-foreground">{m.latin}</span></span><span className="shrink-0 text-xs tabular-nums">{m.confidence}%</span></button></li>)}</ul>
        </div>
      )}
      <div className="mt-3 flex gap-2">
        {onSave && <button type="button" onClick={() => onSave(cur.id)} className="min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Save to garden</button>}
        {onReject && <button type="button" onClick={onReject} className="min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Not this plant</button>}
      </div>
    </div>
  );
});
PlantIdResultCard.displayName = "PlantIdResultCard";

export { PlantIdResultCard };
