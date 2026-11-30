"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ChordDiagramTileProps extends Base {
  /** Chord name, for example "G major". */
  chord: string;
  /** One value per string, low to high. -1 is muted, 0 is open, 1 and up is the fret. */
  frets: number[];
}

/** Chord diagram tile drawn as inline SVG. The frets are also written as text. */
export const ChordDiagramTile = React.forwardRef<HTMLDivElement, ChordDiagramTileProps>(({ chord, frets, className, label, ...props }, ref) => {
  const n = Math.max(2, frets.length);
  const sx = (i: number) => 14 + i * (52 / (n - 1));
  const text = frets.map((f) => (f < 0 ? "muted" : f === 0 ? "open" : `fret ${f}`)).join(", ");
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[9rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-sm font-bold text-foreground">{label ?? chord}</p>
      <svg viewBox="0 0 80 84" role="img" aria-label={`${chord} chord: ${text}`} className="mt-1 block h-auto w-full text-foreground">
        <line x1="14" x2="66" y1="16" y2="16" stroke="currentColor" strokeWidth="3" />
        {[1, 2, 3, 4].map((r) => <line key={r} x1="14" x2="66" y1={16 + r * 14} y2={16 + r * 14} stroke="currentColor" strokeOpacity=".4" />)}
        {frets.map((f, i) => <line key={i} x1={sx(i)} x2={sx(i)} y1="16" y2="72" stroke="currentColor" strokeOpacity=".4" />)}
        {frets.map((f, i) => f < 0 ? <text key={i} x={sx(i)} y="10" textAnchor="middle" fontSize="9" fill="currentColor">x</text> : f === 0 ? <circle key={i} cx={sx(i)} cy="8" r="3" fill="none" stroke="currentColor" /> : <circle key={i} cx={sx(i)} cy={16 + (Math.min(f, 4) - 0.5) * 14} r="4.5" fill="currentColor" />)}
      </svg>
    </div>
  );
});
ChordDiagramTile.displayName = "ChordDiagramTile";
