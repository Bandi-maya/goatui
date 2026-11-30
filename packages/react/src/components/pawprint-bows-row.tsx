"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintBowsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Styles with the pieces in stock. */
  styles: PawprintBow[];
}

export interface PawprintBow {
  id: string;
  /** Style as written, such as Bandana. */
  label: string;
  /** Pieces in stock. */
  pieces: number;
}

/** A bows and bandanas row. A bow mark for each style with its count and the largest solid, and a line in words (Bows 3 styles, 20 pieces, most Bandana). Counts are props from the shelf, display only, nothing is advised. */
const PawprintBowsRow = React.forwardRef<HTMLDivElement, PawprintBowsRowProps>(({ styles, className, ...props }, ref) => {
  const total = styles.reduce((a, s) => a + s.pieces, 0);
  const top = Math.max(0, ...styles.map((s) => s.pieces));
  const most = styles.find((s) => s.pieces === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{styles.map((s) => (<li key={s.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 32 20" className="h-8 w-12" fill={s === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M16 10L3 3v14zM16 10l13-7v14z" /></svg><span>{s.pieces}</span><span>{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{styles.length === 0 || !most || total === 0 ? "Bows none in stock" : `Bows ${styles.length} ${styles.length === 1 ? "style" : "styles"}, ${total} ${total === 1 ? "piece" : "pieces"}, most ${most.label}`}</p>
    </div>
  );
});
PawprintBowsRow.displayName = "PawprintBowsRow";

export { PawprintBowsRow };
