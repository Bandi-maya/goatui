"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpellingTilesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** The word to spell. */
  word: string;
  /** Extra letters mixed in. */
  extra?: string;
  /** Seed for a stable shuffle. */
  seed?: number;
  onSolved?: () => void;
}

function shuffle(s: string[], seed: number) { const a = [...s]; let x = seed || 7; for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/** Spell a word by tapping letter tiles into slots. Backspace and a Clear button undo. Slots say how many letters are left and the word is announced when solved. */
const SpellingTiles = React.forwardRef<HTMLDivElement, SpellingTilesProps>(({ word, extra = "", seed = 3, onSolved, className, ...props }, ref) => {
  const w = word.toUpperCase();
  const tiles = React.useMemo(() => shuffle((w + extra.toUpperCase()).split(""), seed), [w, extra, seed]);
  const [used, setUsed] = React.useState<readonly number[]>([]);
  const typed = used.map((i) => tiles[i]).join(""), solved = typed === w;
  React.useEffect(() => { if (solved) onSolved?.(); }, [solved]);
  const full = used.length >= w.length;
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props} onKeyDown={(e) => { if (e.key === "Backspace") setUsed((u) => u.slice(0, -1)); }}>
      <ol aria-label={`Your word, ${w.length} letters`} className="flex justify-center gap-1.5">{Array.from({ length: w.length }, (_, i) => <li key={i} className={cn("flex h-12 w-10 items-center justify-center rounded-md border-2 text-2xl font-semibold", used[i] != null ? (solved ? "border-primary bg-primary text-primary-foreground" : "border-foreground bg-card text-foreground") : "border-dashed border-border text-transparent")}>{used[i] != null ? tiles[used[i]] : "_"}</li>)}</ol>
      <ul className="mt-4 flex flex-wrap justify-center gap-2">{tiles.map((t, i) => <li key={i}><button type="button" disabled={used.includes(i) || full} aria-label={`Letter ${t}`} onClick={() => setUsed((u) => [...u, i])} className="h-12 w-12 rounded-md border-2 border-border bg-card text-xl font-semibold text-foreground transition-transform active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:border-dashed disabled:opacity-30">{t}</button></li>)}</ul>
      <div className="mt-3 flex justify-center gap-2"><button type="button" onClick={() => setUsed((u) => u.slice(0, -1))} className="h-10 rounded-md border border-border px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Undo</button><button type="button" onClick={() => setUsed([])} className="h-10 rounded-md border border-border px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear</button></div>
      <p role="status" className="mt-2 text-center text-lg font-medium text-foreground">{solved ? `You spelled ${word}!` : full ? "Not quite, try Undo." : ""}</p>
    </div>
  );
});
SpellingTiles.displayName = "SpellingTiles";

export { SpellingTiles };
