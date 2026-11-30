"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MatchPair { id: string; left: string; right: string }

export interface MatchPairsGameProps extends React.HTMLAttributes<HTMLDivElement> {
  pairs: readonly MatchPair[];
  /** Order of the right column as pair ids. Defaults to reversed so it is not already matched. */
  rightOrder?: readonly string[];
  onComplete?: (mistakes: number) => void;
}

/** Match terms to meanings. Pick one on the left, then one on the right. A match locks both, a miss counts a mistake. */
const MatchPairsGame = React.forwardRef<HTMLDivElement, MatchPairsGameProps>(({ pairs, rightOrder, onComplete, className, ...props }, ref) => {
  const [left, setLeft] = React.useState<string | null>(null);
  const [matched, setMatched] = React.useState<ReadonlySet<string>>(new Set());
  const [miss, setMiss] = React.useState(0);
  const [flash, setFlash] = React.useState<string | null>(null);
  const order = rightOrder ?? [...pairs].reverse().map((p) => p.id);
  const byId = new Map(pairs.map((p) => [p.id, p]));
  const pickRight = (id: string) => {
    if (!left) return;
    if (left === id) {
      const n = new Set(matched).add(id); setMatched(n); setLeft(null);
      if (n.size === pairs.length) onComplete?.(miss);
    } else { setMiss((m) => m + 1); setFlash(id); setTimeout(() => setFlash(null), 400); }
  };
  const cell = (on: boolean, done: boolean, bad: boolean) => cn("min-h-11 w-full rounded-md border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default", done ? "border-border bg-muted text-muted-foreground line-through" : on ? "border-primary bg-muted text-foreground" : bad ? "border-destructive text-foreground" : "border-border bg-card text-foreground hover:bg-muted/60");
  const all = matched.size === pairs.length;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <p aria-live="polite" className="mb-2 text-xs tabular-nums text-muted-foreground">{all ? `All matched with ${miss} ${miss === 1 ? "mistake" : "mistakes"}` : `${matched.size} of ${pairs.length} matched · ${miss} ${miss === 1 ? "mistake" : "mistakes"}`}</p>
      <div className="grid grid-cols-2 gap-3">
        <ul className="flex flex-col gap-2">{pairs.map((p) => <li key={p.id}><button type="button" aria-pressed={left === p.id} disabled={matched.has(p.id)} onClick={() => setLeft(left === p.id ? null : p.id)} className={cell(left === p.id, matched.has(p.id), false)}>{p.left}</button></li>)}</ul>
        <ul className="flex flex-col gap-2">{order.map((id) => <li key={id}><button type="button" disabled={matched.has(id) || !left} onClick={() => pickRight(id)} className={cell(false, matched.has(id), flash === id)}>{byId.get(id)?.right}</button></li>)}</ul>
      </div>
    </div>
  );
});
MatchPairsGame.displayName = "MatchPairsGame";

export { MatchPairsGame };
