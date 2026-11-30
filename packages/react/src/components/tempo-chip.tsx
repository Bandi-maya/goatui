"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TempoChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  bpm?: number;
  defaultBpm?: number;
  onBpmChange?: (bpm: number) => void;
  min?: number;
  max?: number;
  /** Beats per minute moved by each press. */
  step?: number;
}

const word = (b: number) => (b < 60 ? "Largo" : b < 76 ? "Adagio" : b < 108 ? "Andante" : b < 120 ? "Moderato" : b < 156 ? "Allegro" : "Presto");

/** A metronome tempo chip. The tempo in beats per minute with its Italian word (Andante, Allegro), and minus and plus buttons. Limits switch the buttons off. Controlled or uncontrolled. It makes no sound. */
const TempoChip = React.forwardRef<HTMLDivElement, TempoChipProps>(({ bpm, defaultBpm = 96, onBpmChange, min = 30, max = 240, step = 4, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultBpm);
  const v = bpm ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (bpm === undefined) setInner(c); onBpmChange?.(c); };
  const btn = "flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent";
  return (
    <div ref={ref} className={cn("inline-flex items-center gap-2 rounded-md border-2 border-foreground bg-card p-1.5", className)} {...props}>
      <button type="button" aria-label="Slower" disabled={v <= min} onClick={() => set(v - step)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12" /></svg></button>
      <div role="status" className="min-w-[5.5rem] text-center">
        <p className="text-lg font-semibold tabular-nums leading-tight text-foreground">{v} <span className="text-xs">bpm</span></p>
        <p className="text-xs font-semibold text-muted-foreground">{word(v)}</p>
      </div>
      <button type="button" aria-label="Faster" disabled={v >= max} onClick={() => set(v + step)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12M10 4v12" /></svg></button>
    </div>
  );
});
TempoChip.displayName = "TempoChip";

export { TempoChip };
